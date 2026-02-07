import { Reservation } from '../types';

export function isValidName(name: string): boolean {
  return name.trim().length > 0;
}

export function normalizeName(name: string): string {
  return (name || '').trim().toLowerCase();
}

export function findExistingBooking(
  name: string,
  reservations: Reservation[],
  currentDate: string
): Reservation | undefined {
  const normalized = normalizeName(name);
  return reservations.find(r =>
    normalizeName(r.name) === normalized && r.date >= currentDate
  );
}

export function isSlotBooked(
  courtNumber: number,
  date: string,
  hour: number,
  reservations: Reservation[]
): boolean {
  return reservations.some(r =>
    r.courtNumber === courtNumber && r.date === date && r.startHour === hour
  );
}
