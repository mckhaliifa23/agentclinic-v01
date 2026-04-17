/**
 * Shared type definitions for AgentClinic
 */

export type SSEEvent =
  | { type: 'visit_created'; data: VisitCreatedEvent }
  | { type: 'visit_resolved'; data: VisitResolvedEvent }
  | { type: 'referral_created'; data: ReferralCreatedEvent }
  | { type: 'chronic_flagged'; data: ChronicFlaggedEvent };

export interface VisitCreatedEvent {
  visitId: string;
  patientId: string;
  timestamp: string;
}

export interface VisitResolvedEvent {
  visitId: string;
  patientId: string;
  resolutionTime: string;
}

export interface ReferralCreatedEvent {
  referralId: string;
  patientId: string;
  ailmentCode: string;
  timestamp: string;
}

export interface ChronicFlaggedEvent {
  patientId: string;
  ailmentCode: string;
  visitCount: number;
  flaggedAt: string;
}

export interface ErrorResponse {
  error: string;
  code: string;
  details?: unknown;
}

export enum ErrorCodes {
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  PATIENT_NOT_FOUND = 'PATIENT_NOT_FOUND',
  UNAUTHORIZED = 'UNAUTHORIZED',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  CONFLICT = 'CONFLICT',
}
