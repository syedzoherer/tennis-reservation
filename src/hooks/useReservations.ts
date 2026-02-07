import { useState, useEffect, useCallback } from 'react';
import { Reservation } from '../types';
import { getReservations, saveReservations, generateId } from '../utils/storage';
import { getToday, isSlotPast } from '../utils/dateUtils';
import { isSlotBooked, findExistingBooking, isValidName } from '../utils/validation';

export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    const loaded = getReservations();
    const current = loaded.filter(r => !isSlotPast(r.date, r.startHour));
    if (current.length !== loaded.length) saveReservations(current);
    setReservations(current);
  }, []);

  const addReservation = useCallback((
    courtNumber: number,
    date: string,
    hour: number,
    name: string
  ): { success: boolean; error?: string } => {
    if (!isValidName(name)) return { success: false, error: 'Name is required' };

    const fresh = getReservations();
    const existing = findExistingBooking(name, fresh, getToday());
    if (existing) {
      return { success: false, error: `You already have a reservation: Court ${existing.courtNumber} on ${existing.date} at ${existing.startHour}` };
    }

    if (isSlotBooked(courtNumber, date, hour, fresh)) {
      setReservations(fresh);
      return { success: false, error: 'This slot was just booked. Please select another.' };
    }

    const newRes: Reservation = {
      id: generateId(),
      courtNumber,
      date,
      startHour: hour,
      name: name.trim(),
      createdAt: new Date().toISOString()
    };

    const updated = [...fresh, newRes];
    saveReservations(updated);
    setReservations(updated);
    return { success: true };
  }, []);

  const removeReservation = useCallback((id: string): boolean => {
    const updated = reservations.filter(r => r.id !== id);
    saveReservations(updated);
    setReservations(updated);
    return true;
  }, [reservations]);

  const refresh = useCallback(() => setReservations(getReservations()), []);

  return { reservations, addReservation, removeReservation, refresh };
}
