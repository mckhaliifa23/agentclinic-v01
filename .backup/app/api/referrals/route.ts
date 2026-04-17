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
 * GET /api/referrals
 *
 * Get pending referrals (those not yet acknowledged)
 */
export async function GET(request: NextRequest) {
  return withAuth(request, async () => {
    try {
      const db = getDb();

      // Get referrals that haven't been acknowledged
      const referrals = await db
        .select()
        .from(schema.referrals)
        .where(sql`acknowledged_at IS NULL`)
        .orderBy(schema.referrals.createdAt);

      return NextResponse.json({
        referrals,
      });
    } catch (error) {
      console.error('Error listing referrals:', error);
      const errorResponse = createErrorResponse(
        'Failed to list referrals',
        ErrorCodes.INTERNAL_ERROR,
      );
      return NextResponse.json(errorResponse, {
        status: getStatusCodeForError(ErrorCodes.INTERNAL_ERROR),
      });
    }
  });
}
