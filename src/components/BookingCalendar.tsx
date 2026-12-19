import { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toDateKey, type Language } from '../data/studioData';

interface BookingCalendarProps {
  lang: Language;
  viewMonth: Date;
  selectedDateKey: string | null;
  onChangeMonth: (next: Date) => void;
  onSelectDate: (dateKey: string) => void;
}

export function BookingCalendar({
  lang,
  viewMonth,
  selectedDateKey,
  onChangeMonth,
  onSelectDate,
}: BookingCalendarProps) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const currentMonthStart = useMemo(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
    [today],
  );

  const monthStart = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
  const canGoPrev = monthStart.getTime() > currentMonthStart.getTime();

  const maxMonthStart = new Date(today.getFullYear(), today.getMonth() + 6, 1);
  const canGoNext = monthStart.getTime() < maxMonthStart.getTime();

  const monthLabel = monthStart.toLocaleDateString(
    lang === 'ar' ? 'ar-EG' : 'en-US',
    { month: 'long', year: 'numeric' },
  );

  const weekdayLabels = useMemo(() => {
    const baseSunday = new Date(2026, 0, 4); // Sunday
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(baseSunday);
      d.setDate(baseSunday.getDate() + i);
      return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
        weekday: 'short',
      });
    });
  }, [lang]);

  const calendarCells = useMemo(() => {
    const year = monthStart.getFullYear();
    const month = monthStart.getMonth();
    const firstWeekday = monthStart.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ date: Date | null; key: string }> = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push({ date: null, key: `pad-${i}` });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const d = new Date(year, month, day);
      cells.push({ date: d, key: toDateKey(d) });
    }
    return cells;
  }, [monthStart]);

  const handlePrev = () => {
    if (!canGoPrev) return;
    onChangeMonth(new Date(monthStart.getFullYear(), monthStart.getMonth() - 1, 1));
  };

  const handleNext = () => {
    if (!canGoNext) return;
    onChangeMonth(new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 1));
  };

  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-slate-900">{monthLabel}</h4>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label={lang === 'ar' ? 'الشهر السابق' : 'Previous month'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer nexus-subtle-fade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <PrevIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label={lang === 'ar' ? 'الشهر التالي' : 'Next month'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer nexus-subtle-fade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekdayLabels.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="text-center text-[11px] font-medium text-slate-400 py-1 truncate"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarCells.map((cell) => {
          if (!cell.date) {
            return <div key={cell.key} className="h-10" aria-hidden="true" />;
          }

          const dateKey = cell.key;
          const isPast = cell.date.getTime() < today.getTime();
          const dayOfWeek = cell.date.getDay();
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
          const isDisabled = isPast || isWeekend;
          const isSelected = selectedDateKey === dateKey;
          const isToday = toDateKey(today) === dateKey;

          return (
            <button
              key={dateKey}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelectDate(dateKey)}
              aria-label={cell.date.toDateString()}
              aria-pressed={isSelected}
              className={`relative h-10 w-full rounded-lg text-sm tabular-nums nexus-subtle-fade flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isSelected
                  ? 'nexus-accent-gradient text-white font-semibold cursor-pointer'
                  : isDisabled
                    ? 'text-slate-300 cursor-not-allowed'
                    : 'text-slate-800 font-medium hover:bg-blue-50 hover:text-blue-700 cursor-pointer'
              }`}
            >
              <span>{cell.date.getDate()}</span>
              {isToday && !isSelected && (
                <span
                  className="absolute bottom-1 w-1 h-1 rounded-full bg-blue-600"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
