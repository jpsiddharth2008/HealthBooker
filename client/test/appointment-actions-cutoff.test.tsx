import type { AppointmentDto } from '@healthbooker/shared';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CutoffNote } from '@/components/appointment-actions';

describe('CutoffNote', () => {
  it('does not tell a patient that changes "close before the visit" once the visit is already under way', () => {
    const start = new Date(Date.now() - 15 * 60_000);
    const end = new Date(Date.now() + 15 * 60_000);
    const appointment = {
      id: 'a1',
      viewer: 'patient',
      status: 'confirmed',
      mode: 'video',
      start: start.toISOString(),
      end: end.toISOString(),
      actions: {
        canCancel: false,
        canReschedule: false,
        canConfirm: false,
        canDecline: false,
        canComplete: false,
        canNoShow: false,
        canEditNotes: false,
        canReview: false,
        canPay: false,
      },
    } as unknown as AppointmentDto;

    render(<CutoffNote appointment={appointment} />);

    expect(screen.queryByText(/Changes close/)).toBeNull();
  });
});
