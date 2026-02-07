export interface Reservation {
  id: string;
  courtNumber: number;
  date: string;
  startHour: number;
  name: string;
  createdAt: string;
}

export type SlotState = 'available' | 'booked' | 'past';

export interface TimeSlot {
  hour: number;
  state: SlotState;
  reservation?: Reservation;
}

export interface ModalState {
  isOpen: boolean;
  type: 'booking' | 'cancel' | null;
  courtNumber: number | null;
  hour: number | null;
  date: string | null;
}
