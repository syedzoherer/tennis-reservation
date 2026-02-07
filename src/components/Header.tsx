import { getToday, getTomorrow, formatDate } from '../utils/dateUtils';

interface HeaderProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export function Header({ selectedDate, onDateChange }: HeaderProps) {
  const today = getToday();
  const tomorrow = getTomorrow();

  return (
    <header className="bg-green-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <h1 className="text-xl font-bold">🎾 Tennis Court Reservations</h1>
        <div className="flex gap-2">
          <button
            onClick={() => onDateChange(today)}
            className={`px-4 py-2 rounded font-medium transition ${
              selectedDate === today ? 'bg-white text-green-600' : 'bg-green-700 hover:bg-green-800'
            }`}
          >
            Today
          </button>
          <button
            onClick={() => onDateChange(tomorrow)}
            className={`px-4 py-2 rounded font-medium transition ${
              selectedDate === tomorrow ? 'bg-white text-green-600' : 'bg-green-700 hover:bg-green-800'
            }`}
          >
            Tomorrow
          </button>
        </div>
      </div>
      <p className="max-w-6xl mx-auto mt-2 text-green-100 text-center sm:text-left">{formatDate(selectedDate)}</p>
    </header>
  );
}
