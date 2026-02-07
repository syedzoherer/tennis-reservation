import { Reservation } from '../types';
import { Court } from './Court';

interface CourtGridProps {
  date: string;
  reservations: Reservation[];
  onBookSlot: (courtNumber: number, hour: number) => void;
  onCancelSlot: (reservation: Reservation) => void;
}

export function CourtGrid({ date, reservations, onBookSlot, onCancelSlot }: CourtGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 max-w-6xl mx-auto">
      {[1, 2, 3, 4].map(courtNumber => (
        <Court
          key={courtNumber}
          courtNumber={courtNumber}
          date={date}
          reservations={reservations}
          onBookSlot={hour => onBookSlot(courtNumber, hour)}
          onCancelSlot={onCancelSlot}
        />
      ))}
    </div>
  );
}
