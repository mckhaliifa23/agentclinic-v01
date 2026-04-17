import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

/**
 * Patients table - stores patient information
 */
export const patients = sqliteTable('patients', {
  id: text('id').primaryKey(),
  patientId: text('patient_id').notNull(), // AgentClinic patient ID
  name: text('name').notNull(),
  agentName: text('agent_name').notNull(), // AI agent name
  email: text('email'),
  phone: text('phone'),
  status: text('status').notNull().default('active'), // 'active', 'inactive', 'archived'
  version: text('version'), // Agent model version
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

/**
 * Visits table - stores patient visits
 */
export const visits = sqliteTable('visits', {
  id: text('id').primaryKey(),
  visitId: text('visit_id').notNull(), // AgentClinic visit ID
  patientId: text('patient_id').notNull().references(() => patients.id),
  state: text('state').notNull().default('AWAITING_FOLLOWUP'), // 'AWAITING_FOLLOWUP', 'RESOLVED', etc.
  severity: text('severity'), // '1', '2', '3', etc.
  diagnoses: text('diagnoses'), // JSON string of diagnoses
  prescriptions: text('prescriptions'), // JSON string of prescriptions
  vitals: text('vitals'), // JSON string of vitals
  subjective: text('subjective'),
  objective: text('objective'),
  assessment: text('assessment'),
  plan: text('plan'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
  resolvedAt: text('resolved_at'),
});

/**
 * Ailments table - stores ailment definitions
 */
export const ailments = sqliteTable('ailments', {
  code: text('code').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  category: text('category'),
});

/**
 * Treatments table - stores treatment definitions
 */
export const treatments = sqliteTable('treatments', {
  code: text('code').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  category: text('category'),
});

/**
 * AilmentTreatments table - maps ailments to recommended treatments
 */
export const ailmentTreatments = sqliteTable('ailment_treatments', {
  ailmentCode: text('ailment_code').notNull().references(() => ailments.code),
  treatmentCode: text('treatment_code').notNull().references(() => treatments.code),
  effectivenessScore: integer('effectiveness_score'), // 0-100
  totalResolved: integer('total_resolved').default(0),
  totalUnresolved: integer('total_unresolved').default(0),
  totalPrescribed: integer('total_prescribed').default(0),
  seedEffectiveness: integer('seed_effectiveness').notNull().default(50), // 0-100
});

/**
 * Referrals table - stores referrals to specialists
 */
export const referrals = sqliteTable('referrals', {
  id: text('id').primaryKey(),
  patientId: text('patient_id').notNull().references(() => patients.id),
  ailmentCode: text('ailment_code').notNull().references(() => ailments.code),
  status: text('status').notNull().default('pending'), // 'pending', 'scheduled', 'completed', 'cancelled'
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});
