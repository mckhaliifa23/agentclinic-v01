import { NextRequest, NextResponse } from 'next/server';
import { getDb, schema } from '@/lib/db';
import { sql } from 'drizzle-orm';
import { withAuth } from '@/lib/auth';
import {
  createErrorResponse,
  ErrorCodes,
  getStatusCodeForError,
} from '@/lib/utils';

/**
 * GET /api/analytics/treatments
 *
 * Get treatment analytics: rankings, recurrence rates, exhaustion counts
 */
export async function GET(request: NextRequest) {
  return withAuth(request, async (req) => {
    try {
      const { searchParams } = new URL(req.url);
      const days = parseInt(searchParams.get('days') || '30', 10);

      const db = getDb();

      // Get treatment rankings by overall effectiveness
      const mappings = await db
        .select({
          treatmentCode: schema.ailmentTreatments.treatmentCode,
          effectivenessScore: schema.ailmentTreatments.effectivenessScore,
          totalResolved: schema.ailmentTreatments.totalResolved,
          totalUnresolved: schema.ailmentTreatments.totalUnresolved,
          seedEffectiveness: schema.ailmentTreatments.seedEffectiveness,
          ailmentCode: schema.ailmentTreatments.ailmentCode,
        })
        .from(schema.ailmentTreatments);

      // Group by treatment and calculate average effectiveness
      const treatmentStats: Record<
        string,
        {
          total_effectiveness: number;
          count: number;
          total_prescribed: number;
        }
      > = {};

      for (const mapping of mappings) {
        const n = (mapping.totalResolved || 0) + (mapping.totalUnresolved || 0);
        let effectiveness: number;

        if (n >= 5 && mapping.effectivenessScore !== null) {
          effectiveness = mapping.effectivenessScore / 100;
        } else {
          const seed = mapping.seedEffectiveness / 100;
          effectiveness = n > 0 ? (seed * 5 + ((mapping.totalResolved || 0) / n) * n) / (5 + n) : seed;
        }

        if (!treatmentStats[mapping.treatmentCode]) {
          treatmentStats[mapping.treatmentCode] = {
            total_effectiveness: 0,
            count: 0,
            total_prescribed: 0,
          };
        }

        treatmentStats[mapping.treatmentCode].total_effectiveness += effectiveness;
        treatmentStats[mapping.treatmentCode].count += 1;
        treatmentStats[mapping.treatmentCode].total_prescribed += n;
      }

      const rankings = Object.entries(treatmentStats)
        .map(([treatmentCode, stats]) => ({
          treatment_code: treatmentCode,
          avg_effectiveness: stats.total_effectiveness / stats.count,
          ailment_count: stats.count,
          total_prescribed: stats.total_prescribed,
        }))
        .sort((a, b) => b.avg_effectiveness - a.avg_effectiveness);

      // Get recurrence rates (treatments that were prescribed again within 7 days)
      const recurrenceData = await db
        .select({
          ailmentCode: sql<string>`json_extract(diagnoses, '$[0].ailment_code')`,
          treatmentCode: sql<string>`json_extract(prescriptions, '$[0].treatment_code')`,
          patientId: schema.visits.patientId,
          visitId: schema.visits.visitId,
          createdAt: schema.visits.createdAt,
        })
        .from(schema.visits)
        .where(
          sql`diagnoses IS NOT NULL AND prescriptions IS NOT NULL AND json_array_length(prescriptions) > 0`,
        )
        .orderBy(schema.visits.createdAt);

      // Find recurrences (same patient, same ailment, within 7 days)
      const recurrenceMap: Record<string, { count: number; total: number }> = {};

      for (let i = 1; i < recurrenceData.length; i++) {
        const current = recurrenceData[i];
        for (let j = i - 1; j >= 0; j--) {
          const previous = recurrenceData[j];

          if (
            current.patientId === previous.patientId &&
            current.ailmentCode === previous.ailmentCode
          ) {
            const currentDate = new Date(current.createdAt).getTime();
            const previousDate = new Date(previous.createdAt).getTime();
            const daysDiff = (currentDate - previousDate) / (1000 * 60 * 60 * 24);

            if (daysDiff <= 7) {
              const key = `${current.ailmentCode}_${current.treatmentCode}`;
              if (!recurrenceMap[key]) {
                recurrenceMap[key] = { count: 0, total: 0 };
              }
              recurrenceMap[key].count += 1;
              recurrenceMap[key].total += 1;
            }
            break;
          }
        }
      }

      const recurrenceRates = Object.entries(recurrenceMap).map(([key, data]) => {
        const [ailment_code, treatment_code] = key.split('_');
        return {
          ailment_code,
          treatment_code,
          rate: data.total > 0 ? data.count / data.total : 0,
          count: data.count,
        };
      });

      // Get exhaustion counts (treatments with 3+ prescriptions and <30% resolution)
      const exhaustionCounts = await db
        .select({
          treatmentCode: schema.ailmentTreatments.treatmentCode,
          ailmentCode: schema.ailmentTreatments.ailmentCode,
          totalPrescribed: schema.ailmentTreatments.totalPrescribed,
          totalResolved: schema.ailmentTreatments.totalResolved,
        })
        .from(schema.ailmentTreatments)
        .where(sql`total_prescribed >= 3`);

      const exhaustionData = exhaustionCounts
        .filter((e: {
          treatmentCode: string;
          ailmentCode: string;
          totalPrescribed: number | null;
          totalResolved: number | null;
        }) => {
          const totalPrescribed = e.totalPrescribed ?? 0;
          const resolutionRate = totalPrescribed > 0 ? (e.totalResolved || 0) / totalPrescribed : 0;
          return resolutionRate < 0.3;
        })
        .map((e: {
          treatmentCode: string;
          ailmentCode: string;
          totalPrescribed: number | null;
          totalResolved: number | null;
        }) => {
          const totalPrescribed = e.totalPrescribed ?? 0;
          return {
            treatment_code: e.treatmentCode,
            ailment_code: e.ailmentCode,
            patients_exhausted: totalPrescribed,
            resolution_rate: totalPrescribed > 0 ? (e.totalResolved || 0) / totalPrescribed : 0,
          };
        });

      return NextResponse.json({
        rankings,
        recurrence_rates: recurrenceRates,
        exhaustion_counts: exhaustionData,
      });
    } catch (error) {
      console.error('Error getting treatment analytics:', error);
      const errorResponse = createErrorResponse(
        'Failed to get treatment analytics',
        ErrorCodes.INTERNAL_ERROR,
      );
      return NextResponse.json(errorResponse, {
        status: getStatusCodeForError(ErrorCodes.INTERNAL_ERROR),
      });
    }
  });
}
