import { describe, it, expect } from "vitest";

describe("Booking validation", () => {
  interface BookingData {
    agent_id: string | number;
    therapy_id: string | number;
    scheduled_at: string;
  }

  function validateBooking(data: BookingData): { valid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    const agentId = Number(data.agent_id);
    const therapyId = Number(data.therapy_id);
    const scheduledAt = data.scheduled_at;

    if (!agentId || isNaN(agentId)) {
      errors.agent_id = "Please select an agent.";
    }
    if (!therapyId || isNaN(therapyId)) {
      errors.therapy_id = "Please select a therapy.";
    }
    if (!scheduledAt) {
      errors.scheduled_at = "Please select a date and time.";
    } else if (new Date(scheduledAt) <= new Date()) {
      errors.scheduled_at = "Appointment must be scheduled in the future.";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }

  it("passes with valid data", () => {
    const result = validateBooking({
      agent_id: "1",
      therapy_id: "1",
      scheduled_at: "2026-12-31T10:00",
    });
    expect(result.valid).toBe(true);
    expect(Object.keys(result.errors)).toHaveLength(0);
  });

  it("fails with missing agent_id", () => {
    const result = validateBooking({
      agent_id: "",
      therapy_id: "1",
      scheduled_at: "2026-12-31T10:00",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.agent_id).toBe("Please select an agent.");
  });

  it("fails with missing therapy_id", () => {
    const result = validateBooking({
      agent_id: "1",
      therapy_id: "",
      scheduled_at: "2026-12-31T10:00",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.therapy_id).toBe("Please select a therapy.");
  });

  it("fails with missing scheduled_at", () => {
    const result = validateBooking({
      agent_id: "1",
      therapy_id: "1",
      scheduled_at: "",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.scheduled_at).toBe("Please select a date and time.");
  });

  it("fails with past datetime", () => {
    const result = validateBooking({
      agent_id: "1",
      therapy_id: "1",
      scheduled_at: "2020-01-01T10:00",
    });
    expect(result.valid).toBe(false);
    expect(result.errors.scheduled_at).toBe("Appointment must be scheduled in the future.");
  });

  it("fails with multiple errors", () => {
    const result = validateBooking({
      agent_id: "",
      therapy_id: "",
      scheduled_at: "",
    });
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors)).toHaveLength(3);
  });
});
