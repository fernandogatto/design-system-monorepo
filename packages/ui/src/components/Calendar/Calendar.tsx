import { useMemo, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@ds/icons";
import "./Calendar.css";

export interface CalendarProps {
  /** Data selecionada (controlado). */
  value?: Date;
  /** Chamado com a nova data ao selecionar um dia. */
  onChange?: (date: Date) => void;
  /** Mês inicialmente exibido. @default hoje */
  initialMonth?: Date;
}

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
const MONTH_NAMES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function buildMonthGrid(monthDate: Date): (Date | null)[] {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = firstDay.getDay();

  const cells: (Date | null)[] = Array.from({ length: leadingBlanks }, () => null);
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(year, month, day));
  }
  return cells;
}

export function Calendar({ value, onChange, initialMonth }: CalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(initialMonth ?? value ?? new Date());

  const cells = useMemo(() => buildMonthGrid(visibleMonth), [visibleMonth]);
  const today = new Date();

  function goToPreviousMonth() {
    setVisibleMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  }

  function goToNextMonth() {
    setVisibleMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  }

  return (
    <div className="ds-calendar">
      <div className="ds-calendar__header">
        <button type="button" aria-label="Mês anterior" onClick={goToPreviousMonth}>
          <ChevronLeftIcon size={16} />
        </button>
        <span className="ds-calendar__title">
          {MONTH_NAMES[visibleMonth.getMonth()]} {visibleMonth.getFullYear()}
        </span>
        <button type="button" aria-label="Próximo mês" onClick={goToNextMonth}>
          <ChevronRightIcon size={16} />
        </button>
      </div>

      <div className="ds-calendar__weekdays">
        {WEEKDAYS.map((day, i) => (
          <span key={i}>{day}</span>
        ))}
      </div>

      <div className="ds-calendar__grid" role="grid">
        {cells.map((date, i) =>
          date ? (
            <button
              key={date.toISOString()}
              type="button"
              role="gridcell"
              className={[
                "ds-calendar__day",
                value && isSameDay(date, value) ? "ds-calendar__day--selected" : "",
                isSameDay(date, today) ? "ds-calendar__day--today" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => onChange?.(date)}
            >
              {date.getDate()}
            </button>
          ) : (
            <span key={`blank-${i}`} />
          )
        )}
      </div>
    </div>
  );
}
