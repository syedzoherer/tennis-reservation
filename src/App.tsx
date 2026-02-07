import { useState } from 'react';
import { Reservation } from './types';
import { useReservations } from './hooks/useReservations';
import { getToday } from './utils/dateUtils';
import { Header } from './components/Header';
import { CourtGrid } from './components/CourtGrid';
import { BookingModal } from './components/BookingModal';
import { CancelModal } from './components/CancelModal';

interface ModalState {
  type: 'book' | 'cancel' | null;
  courtNumber?: number;
  hour?: number;
  reservation?: Reservation;
}

function App() {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [modal, setModal] = useState<ModalState>({ type: null });
  const { reservations, addReservation, removeReservation } = useReservations();

  const handleConfirmBooking = (name: string) => {
    if (modal.courtNumber === undefined || modal.hour === undefined) {
      return { success: false, error: 'Invalid slot' };
    }
    const result = addReservation(modal.courtNumber, selectedDate, modal.hour, name);
    if (result.success) setModal({ type: null });
    return result;
  };

  const handleConfirmCancel = () => {
    if (modal.reservation) {
      removeReservation(modal.reservation.id);
      setModal({ type: null });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header selectedDate={selectedDate} onDateChange={setSelectedDate} />
      <main>
        <CourtGrid
          date={selectedDate}
          reservations={reservations}
          onBookSlot={(courtNumber, hour) => setModal({ type: 'book', courtNumber, hour })}
          onCancelSlot={reservation => setModal({ type: 'cancel', reservation })}
        />
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>○ Available &nbsp; ● Booked &nbsp; ◐ Past</p>
      </footer>

      {modal.type === 'book' && modal.courtNumber !== undefined && modal.hour !== undefined && (
        <BookingModal
          courtNumber={modal.courtNumber}
          date={selectedDate}
          hour={modal.hour}
          onConfirm={handleConfirmBooking}
          onClose={() => setModal({ type: null })}
        />
      )}

      {modal.type === 'cancel' && modal.reservation && (
        <CancelModal
          reservation={modal.reservation}
          onConfirm={handleConfirmCancel}
          onClose={() => setModal({ type: null })}
        />
      )}
    </div>
  );
}

export default App;
