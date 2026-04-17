import { NextRequest } from 'next/server';
import { eventEmitter } from '@/lib/events';
import type { SSEEvent } from '@/types';

/**
 * GET /api/events
 *
 * SSE endpoint for real-time dashboard updates (no auth required)
 */
export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();

  // Create a readable stream for SSE
  const stream = new ReadableStream({
    start(controller) {
      // Send initial connection message
      const data = `event: connected\ndata: ${JSON.stringify({
        timestamp: new Date().toISOString(),
        message: 'SSE connection established',
      })}\n\n`;
      controller.enqueue(encoder.encode(data));

      // Subscribe to all event types
      const unsubscribers: Array<() => void> = [];

      const eventTypes: SSEEvent['type'][] = [
        'visit_created',
        'visit_resolved',
        'referral_created',
        'chronic_flagged',
      ];

      for (const eventType of eventTypes) {
        const unsubscribe = eventEmitter.on(eventType, (event) => {
          const data = `event: ${eventType}\ndata: ${JSON.stringify(event)}\n\n`;
          controller.enqueue(encoder.encode(data));
        });
        unsubscribers.push(unsubscribe);
      }

      // Send keepalive comments every 30 seconds
      const keepaliveInterval = setInterval(() => {
        controller.enqueue(encoder.encode(': keepalive\n\n'));
      }, 30000);

      // Cleanup on close
      request.signal.addEventListener('abort', () => {
        clearInterval(keepaliveInterval);
        unsubscribers.forEach((unsub) => unsub());
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
