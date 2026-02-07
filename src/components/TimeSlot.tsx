import { Reservation } from '../types';
import { formatHour, isSlotPast } from '../utils/dateUtils';

interface TimeSlotProps {
  hour: number;
  date: string;
  reservation?: Reservation;
  onBook: () => void;
  onCancel: () => void;
}

export function TimeSlot({ hour, date, reservation, onBook, onCancel }: TimeSlotProps) {
  const isPast = isSlotPast(date, hour);

  if (isPast) {
    return (
      <div className="p-3 bg-gray-200 text-gray-500 rounded text-sm opacity-60">
        {formatHour(hour)}
      </div>
    );
  }

  if (reservation) {
    return (
      <button
        onClick={onCancel}
        className="w-full p-3 bg-red-100 border-2 border-red-400 text-red-700 rounded text-sm hover:bg-red-200 transition"
        title={`Booked by ${reservation.name}`}
      >
        <div className="font-medium">{formatHour(hour)}</div>
        <div className="text-xs truncate">{reservation.name}</div>
      </button>
    );
  }

  return (
    <button
      onClick={onBook}
      className="w-full p-3 bg-green-100 border-2 border-green-400 text-green-700 rounded text-sm hover:bg-green-200 transition"
    >
      {formatHour(hour)}
    </button>
  );
}
