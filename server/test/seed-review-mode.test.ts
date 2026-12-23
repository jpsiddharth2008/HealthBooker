import { beforeAll, describe, expect, it } from 'vitest';
import { Appointment, Review } from '../src/models';
import { resetDemoData } from '../src/seed/seed';
import { useDatabase } from './helpers';

useDatabase({ clearEach: false });

beforeAll(async () => {
  await resetDemoData();
});

describe('seeded reviews', () => {
  it('never talk about a video call when the visit was at the clinic', async () => {
    const reviews = await Review.find({ comment: /video/i }).lean();
    expect(reviews.length).toBeGreaterThan(0);
    const appointments = await Appointment.find({ _id: { $in: reviews.map((r) => r.appointment) } })
      .select('mode')
      .lean();
    const mode = new Map(appointments.map((a) => [String(a._id), a.mode]));
    const wrong = reviews.filter((r) => mode.get(String(r.appointment)) !== 'video');
    expect(wrong.map((r) => r.comment)).toEqual([]);
  });
});
