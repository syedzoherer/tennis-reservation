export function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export function getTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function formatHour(hour: number): string {
  if (hour === 12) return '12 PM';
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}

export function isSlotPast(date: string, hour: number): boolean {
  const now = new Date();
  const slotEnd = new Date(`${date}T${String(hour + 1).padStart(2, '0')}:00:00`);
  return slotEnd <= now;
}

export function isWithinOneHour(date: string, hour: number): boolean {
  const now = new Date();
  const slotStart = new Date(`${date}T${String(hour).padStart(2, '0')}:00:00`);
  return slotStart.getTime() - now.getTime() < 60 * 60 * 1000;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

export const HOURS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
