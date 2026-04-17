import { NextRequest, NextResponse } from 'next/server';
import { getDb, schema } from '@/lib/db';
import { eq, and, gt, sql } from 'drizzle-orm';
import { withAuth } from '@/lib/auth';
import {
  createErrorResponse,
  ErrorCodes,
  getStatusCodeForError,
} from '@/lib/utils';

/**
 * GET /api/analytics/overview
 *
 * Get clinic-wide statistics and overview data
 */
export async function GET(request: NextRequest) {
  return withAuth(request, async (req) => {
    try {
      const { searchParams } = new URL(req.url);
      const days = parseInt(searchParams.get('days') || '30', 10);

      const db = getDb();
      const daysAgo = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

      // Get active patient count
      const activePatientsResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(schema.patients)
        .where(eq(schema.patients.status, 'active'));

      const activePatients = activePatientsResult[0]?.count || 0;

      // Get open visits count
      const openVisitsResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(schema.visits)
        .where(eq(schema.visits.state, 'AWAITING_FOLLOWUP'));

      const openVisits = openVisitsResult[0]?.count || 0;

      // Get resolution rate
      const resolvedVisitsResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(schema.visits)
        .where(
          and(
            eq(schema.visits.state, 'RESOLVED'),
            gt(schema.visits.createdAt, daysAgo),
          ),
        );

      const totalVisitsResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(schema.visits)
        .where(gt(schema.visits.createdAt, daysAgo));

      const resolvedCount = resolvedVisitsResult[0]?.count || 0;
      const totalCount = totalVisitsResult[0]?.count || 0;
      const resolutionRate = totalCount > 0 ? resolvedCount / totalCount : 0;

      // Get ailment distribution
      const ailmentDistributionResult = await db
        .select({
          ailmentCode: sql<string>`json_extract(diagnoses, '$[0].ailment_code')`,
        })
        .from(schema.visits)
        .where(
          and(
            gt(schema.visits.createdAt, daysAgo),
            sql`diagnoses IS NOT NULL`,
            sql`json_array_length(diagnoses) > 0`,
          ),
        );

      const ailmentDistribution: Record<string, number> = {};
      for (const row of ailmentDistributionResult) {
        const code = row.ailmentCode;
        if (code) {
          ailmentDistribution[code] = (ailmentDistribution[code] || 0) + 1;
        }
      }

      // Get severity distribution
      const severityDistributionResult = await db
        .select({
          severity: schema.visits.severity,
          count: sql<number>`count(*)`,
        })
        .from(schema.visits)
        .where(
          and(
            gt(schema.visits.createdAt, daysAgo),
            sql`severity IS NOT NULL`,
          ),
        )
        .groupBy(schema.visits.severity);

      const severityDistribution: Record<string, number> = {
        '1': 0,
        '2': 0,
        '3': 0,
        '4': 0,
      };

      for (const row of severityDistributionResult) {
        if (row.severity !== null) {
          severityDistribution[row.severity.toString()] = row.count;
        }
      }

      // Get recent visits
      const recentVisits = await db
        .select({
          visitId: schema.visits.visitId,
          patientId: schema.visits.patientId,
          state: schema.visits.state,
          severity: schema.visits.severity,
          createdAt: schema.visits.createdAt,
          agentName: schema.patients.agentName,
        })
        .from(schema.visits)
        .innerJoin(
          schema.patients,
          eq(schema.visits.patientId, schema.patients.patientId),
        )
        .orderBy(sql`visits.created_at DESC`)
        .limit(20);

      return NextResponse.json({
        active_patients: activePatients,
        open_visits: openVisits,
        resolution_rate: resolutionRate,
        ailment_distribution: ailmentDistribution,
        severity_distribution: severityDistribution,
        recent_visits: recentVisits.map((v: {
          visitId: string;
          patientId: string;
          agentName: string;
          state: string;
          severity: string | null;
          createdAt: string;
        }) => ({
          visit_id: v.visitId,
          patient_id: v.patientId,
          agent_name: v.agentName,
          state: v.state,
          severity: v.severity,
          created_at: v.createdAt,
        })),
      });
    } catch (error) {
      console.error('Error getting analytics overview:', error);
      const errorResponse = createErrorResponse(
        'Failed to get analytics overview',
        ErrorCodes.INTERNAL_ERROR,
      );
      return NextResponse.json(errorResponse, {
        status: getStatusCodeForError(ErrorCodes.INTERNAL_ERROR),
      });
    }
  });
}
