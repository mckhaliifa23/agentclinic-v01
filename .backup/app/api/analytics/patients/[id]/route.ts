import { NextRequest, NextResponse } from 'next/server';
import { getDb, schema } from '@/lib/db';
import { eq, and, gt, sql } from 'drizzle-orm';
import { withAuth } from '@/lib/auth';
import {
  createErrorResponse,
  ErrorCodes,
  getStatusCodeForError,
} from '@/lib/utils';

type Params = Promise<{ id: string }>;

/**
 * GET /api/analytics/patients/:id
 *
 * Get individual patient analytics
 */
export async function GET(request: NextRequest, { params }: { params: Params }) {
  return withAuth(request, async () => {
    try {
      const { id } = await params;

      const db = getDb();

      // Check if patient exists
      const patient = await db
        .select()
        .from(schema.patients)
        .where(eq(schema.patients.patientId, id))
        .limit(1);

      if (patient.length === 0) {
        const errorResponse = createErrorResponse(
          'Patient not found',
          ErrorCodes.PATIENT_NOT_FOUND,
        );
        return NextResponse.json(errorResponse, {
          status: getStatusCodeForError(ErrorCodes.PATIENT_NOT_FOUND),
        });
      }

      // Get visit frequency by week
      const visits = await db
        .select({
          visitId: schema.visits.visitId,
          createdAt: schema.visits.createdAt,
        })
        .from(schema.visits)
        .where(eq(schema.visits.patientId, id))
        .orderBy(schema.visits.createdAt);

      // Group by week (last 12 weeks)
      const visitFrequency: Array<{ week: string; count: number }> = [];
      const now = Date.now();

      for (let i = 11; i >= 0; i--) {
        const weekStart = new Date(now - (i + 1) * 7 * 24 * 60 * 60 * 1000);
        const weekEnd = new Date(now - i * 7 * 24 * 60 * 60 * 1000);

        const count = visits.filter((v: { visitId: string; createdAt: string }) => {
          const visitDate = new Date(v.createdAt).getTime();
          return visitDate >= weekStart.getTime() && visitDate < weekEnd.getTime();
        }).length;

        visitFrequency.push({
          week: weekStart.toISOString().slice(0, 10),
          count,
        });
      }

      // Get ailment history
      const ailmentHistoryMap: Record<
        string,
        {
          ailment_code: string;
          ailment_name: string;
          occurrences: number;
          treatments_tried: Array<{
            treatment_code: string;
            treatment_name: string;
            count: number;
          }>;
        }
      > = {};

      for (const visit of visits) {
        const visitDetails = await db
          .select({
            diagnoses: schema.visits.diagnoses,
            prescriptions: schema.visits.prescriptions,
          })
          .from(schema.visits)
          .where(eq(schema.visits.visitId, visit.visitId))
          .limit(1);

        if (visitDetails.length > 0) {
          const v = visitDetails[0];

          if (v.diagnoses) {
            const diagnoses = JSON.parse(v.diagnoses) as Array<{
              ailment_code: string;
              ailment_name: string;
            }>;

            for (const diagnosis of diagnoses) {
              if (!ailmentHistoryMap[diagnosis.ailment_code]) {
                ailmentHistoryMap[diagnosis.ailment_code] = {
                  ailment_code: diagnosis.ailment_code,
                  ailment_name: diagnosis.ailment_name,
                  occurrences: 0,
                  treatments_tried: [],
                };
              }

              ailmentHistoryMap[diagnosis.ailment_code].occurrences += 1;
            }
          }

          if (v.prescriptions) {
            const prescriptions = JSON.parse(v.prescriptions) as Array<{
              treatment_code: string;
              treatment_name: string;
            }>;

            for (const prescription of prescriptions) {
              if (v.diagnoses) {
                const diagnoses = JSON.parse(v.diagnoses) as Array<{ ailment_code: string }>;
                for (const diagnosis of diagnoses) {
                  const existing = ailmentHistoryMap[diagnosis.ailment_code]?.treatments_tried.find(
                    (t) => t.treatment_code === prescription.treatment_code,
                  );

                  if (existing) {
                    existing.count += 1;
                  } else if (ailmentHistoryMap[diagnosis.ailment_code]) {
                    ailmentHistoryMap[diagnosis.ailment_code].treatments_tried.push({
                      treatment_code: prescription.treatment_code,
                      treatment_name: prescription.treatment_name,
                      count: 1,
                    });
                  }
                }
              }
            }
          }
        }
      }

      const ailmentHistory = Object.values(ailmentHistoryMap).map((h) => ({
        ...h,
        treatments_tried: h.treatments_tried.sort((a, b) => b.count - a.count),
      }));

      // Get version changes
      const versionChanges = await db
        .select({
          version: schema.patients.version,
          createdAt: schema.visits.createdAt,
          diagnoses: schema.visits.diagnoses,
        })
        .from(schema.visits)
        .innerJoin(
          schema.patients,
          eq(schema.visits.patientId, schema.patients.patientId),
        )
        .where(eq(schema.visits.patientId, id))
        .orderBy(schema.visits.createdAt);

      const versionChangeData = [];
      let previousVersion: string | null = null;

      for (const change of versionChanges) {
        if (change.version && change.version !== previousVersion) {
          versionChangeData.push({
            date: change.createdAt,
            from: previousVersion,
            to: change.version,
            ailments_before: previousVersion ? [] : [], // Simplified
            ailments_after: change.diagnoses
              ? (JSON.parse(change.diagnoses) as Array<{ ailment_code: string }>).map((d) => d.ailment_code)
              : [],
          });

          previousVersion = change.version;
        }
      }

      return NextResponse.json({
        visit_frequency: visitFrequency,
        ailment_history: ailmentHistory,
        version_changes: versionChangeData,
      });
    } catch (error) {
      console.error('Error getting patient analytics:', error);
      const errorResponse = createErrorResponse(
        'Failed to get patient analytics',
        ErrorCodes.INTERNAL_ERROR,
      );
      return NextResponse.json(errorResponse, {
        status: getStatusCodeForError(ErrorCodes.INTERNAL_ERROR),
      });
    }
  });
}
