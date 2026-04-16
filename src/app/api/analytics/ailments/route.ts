import { NextRequest, NextResponse } from 'next/server';
import { getDb, schema } from '@/lib/db';
import { gt, sql } from 'drizzle-orm';
import { withAuth } from '@/lib/auth';
import {
  createErrorResponse,
  ErrorCodes,
  getStatusCodeForError,
} from '@/lib/utils';

/**
 * GET /api/analytics/ailments
 *
 * Get ailment analytics: trending, heatmap, treatment effectiveness
 */
export async function GET(request: NextRequest) {
  return withAuth(request, async (req) => {
    try {
      const { searchParams } = new URL(req.url);
      const days = parseInt(searchParams.get('days') || '30', 10);

      const db = getDb();
      const daysAgo = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

      // Get trending ailments (by frequency increase)
      const recentAilmentsResult = await db
        .select({
          ailmentCode: sql<string>`json_extract(diagnoses, '$[0].ailment_code')`,
          count: sql<number>`count(*)`,
        })
        .from(schema.visits)
        .where(
          and(
            gt(schema.visits.createdAt, daysAgo),
            sql`diagnoses IS NOT NULL`,
            sql`json_array_length(diagnoses) > 0`,
          ),
        )
        .groupBy(sql`json_extract(diagnoses, '$[0].ailment_code')`)
        .orderBy(sql`count(*) DESC`);

      const trending = recentAilmentsResult.map((row: { ailmentCode: string; count: number }) => ({
        ailment_code: row.ailmentCode,
        count: row.count,
      }));

      // Get ailment × severity heatmap
      const heatmapResult = await db
        .select({
          ailmentCode: sql<string>`json_extract(diagnoses, '$[0].ailment_code')`,
          severity: schema.visits.severity,
          count: sql<number>`count(*)`,
        })
        .from(schema.visits)
        .where(
          and(
            gt(schema.visits.createdAt, daysAgo),
            sql`diagnoses IS NOT NULL`,
            sql`json_array_length(diagnoses) > 0`,
            sql`severity IS NOT NULL`,
          ),
        )
        .groupBy(
          sql`json_extract(diagnoses, '$[0].ailment_code')`,
          schema.visits.severity,
        );

      const heatmap = heatmapResult.map((row: { ailmentCode: string; severity: string | null; count: number }) => ({
        ailment_code: row.ailmentCode,
        severity: row.severity,
        count: row.count,
      }));

      // Get treatment effectiveness per ailment
      const mappings = await db
        .select({
          ailmentCode: schema.ailmentTreatments.ailmentCode,
          treatmentCode: schema.ailmentTreatments.treatmentCode,
          effectivenessScore: schema.ailmentTreatments.effectivenessScore,
          totalResolved: schema.ailmentTreatments.totalResolved,
          totalUnresolved: schema.ailmentTreatments.totalUnresolved,
          seedEffectiveness: schema.ailmentTreatments.seedEffectiveness,
        })
        .from(schema.ailmentTreatments);

      const treatmentEffectiveness: Record<
        string,
        Array<{
          treatment_code: string;
          score: number;
          n: number;
        }>
      > = {};

      for (const mapping of mappings) {
        const n = (mapping.totalResolved || 0) + (mapping.totalUnresolved || 0);
        let score: number;

        if (n >= 5 && mapping.effectivenessScore !== null) {
          score = mapping.effectivenessScore / 100;
        } else {
          const seed = mapping.seedEffectiveness / 100;
          score = n > 0 ? (seed * 5 + ((mapping.totalResolved || 0) / n) * n) / (5 + n) : seed;
        }

        if (!treatmentEffectiveness[mapping.ailmentCode]) {
          treatmentEffectiveness[mapping.ailmentCode] = [];
        }

        treatmentEffectiveness[mapping.ailmentCode].push({
          treatment_code: mapping.treatmentCode,
          score,
          n,
        });
      }

      // Sort by effectiveness
      for (const ailmentCode in treatmentEffectiveness) {
        treatmentEffectiveness[ailmentCode].sort((a, b) => b.score - a.score);
      }

      return NextResponse.json({
        trending,
        heatmap,
        treatment_effectiveness: treatmentEffectiveness,
      });
    } catch (error) {
      console.error('Error getting ailment analytics:', error);
      const errorResponse = createErrorResponse(
        'Failed to get ailment analytics',
        ErrorCodes.INTERNAL_ERROR,
      );
      return NextResponse.json(errorResponse, {
        status: getStatusCodeForError(ErrorCodes.INTERNAL_ERROR),
      });
    }
  });
}

import { and } from 'drizzle-orm';
