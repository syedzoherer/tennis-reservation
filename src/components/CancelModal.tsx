import { useState } from 'react';
import { Reservation } from '../types';
import { formatHour, formatDate, isWithinOneHour } from '../utils/dateUtils';
import { normalizeName } from '../utils/validation';

interface CancelModalProps {
  reservation: Reservation;
  onConfirm: () => void;
  onClose: () => void;
}

export function CancelModal({ reservation, onConfirm, onClose }: CancelModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const tooLate = isWithinOneHour(reservation.date, reservation.startHour);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (tooLate) {
      setError('Reservations cannot be canceled within 1 hour of the start time.');
      return;
    }
    if (normalizeName(name) !== normalizeName(reservation.name)) {
      setError('Name does not match the reservation.');
      return;
    }
    onConfirm();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h2 className="text-xl font-bold mb-1">Cancel Reservation</h2>
        <p className="text-gray-600 mb-2">Court {reservation.courtNumber} - {formatDate(reservation.date)} at {formatHour(reservation.startHour)}</p>
        <p className="text-gray-600 mb-4">Reserved by: <strong>{reservation.name}</strong></p>
        
        {tooLate ? (
          <>
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
              <p className="text-yellow-800">Reservations cannot be canceled within 1 hour of the start time.</p>
            </div>
            <div className="flex justify-end">
              <button onClick={onClose} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">Close</button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="block mb-4">
              <span className="text-gray-700">Confirm your name to cancel:</span>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="mt-1 block w-full rounded border-gray-300 border p-2 focus:border-red-500 focus:ring-red-500"
                placeholder="Enter your name"
                autoFocus
              />
            </label>
            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
            <div className="flex gap-3 justify-end">
              <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:text-gray-800">Keep Reservation</button>
              <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Cancel Reservation</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
