import { Reservation } from '../types';
import { TimeSlot } from './TimeSlot';
import { HOURS } from '../utils/dateUtils';

interface CourtProps {
  courtNumber: number;
  date: string;
  reservations: Reservation[];
  onBookSlot: (hour: number) => void;
  onCancelSlot: (reservation: Reservation) => void;
}

export function Court({ courtNumber, date, reservations, onBookSlot, onCancelSlot }: CourtProps) {
  const getReservation = (hour: number) =>
    reservations.find(r => r.courtNumber === courtNumber && r.date === date && r.startHour === hour);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-bold text-center mb-3 text-gray-800">Court {courtNumber}</h2>
      <div className="space-y-2">
        {HOURS.map(hour => {
          const res = getReservation(hour);
          return (
            <TimeSlot
              key={hour}
              hour={hour}
              date={date}
              reservation={res}
              onBook={() => onBookSlot(hour)}
              onCancel={() => res && onCancelSlot(res)}
            />
          );
        })}
      </div>
    </div>
  );
}
