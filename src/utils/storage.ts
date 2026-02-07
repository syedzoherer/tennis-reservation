import { Reservation } from '../types';

const STORAGE_KEY = 'tennis-reservations';

export function getReservations(): Reservation[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveReservations(reservations: Reservation[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    return true;
  } catch {
    return false;
  }
}

export function addReservation(reservation: Reservation): boolean {
  const reservations = getReservations();
  reservations.push(reservation);
  return saveReservations(reservations);
}

export function removeReservation(id: string): boolean {
  const reservations = getReservations();
  return saveReservations(reservations.filter(r => r.id !== id));
}

export function generateId(): string {
  return crypto.randomUUID();
}
