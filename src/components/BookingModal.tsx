import { useState } from 'react';
import { formatHour, formatDate } from '../utils/dateUtils';

interface BookingModalProps {
  courtNumber: number;
  date: string;
  hour: number;
  onConfirm: (name: string) => { success: boolean; error?: string };
  onClose: () => void;
}

export function BookingModal({ courtNumber, date, hour, onConfirm, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = onConfirm(name);
    if (!result.success) setError(result.error || 'Booking failed');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h2 className="text-xl font-bold mb-1">Reserve Court {courtNumber}</h2>
        <p className="text-gray-600 mb-4">{formatDate(date)} at {formatHour(hour)}</p>
        <form onSubmit={handleSubmit}>
          <label className="block mb-4">
            <span className="text-gray-700">Your Name:</span>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="mt-1 block w-full rounded border-gray-300 border p-2 focus:border-green-500 focus:ring-green-500"
              placeholder="Enter your name"
              autoFocus
            />
          </label>
          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
          <div className="flex gap-3 justify-end">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:text-gray-800">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Reserve</button>
          </div>
        </form>
      </div>
    </div>
  );
}
