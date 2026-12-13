// Календарь периода: два месяца и выбор диапазона дат.
import { useMemo, useState } from "react";

import {
    SCalendar,
    SWeekdays,
    SWeekday,
    SMonth,
    SMonthHead,
    SMonthTitle,
    SNavButtons,
    SNavButton,
    SDays,
    SDay,
} from "./PeriodCalendar.styled";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const MONTHS = [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь",
];

function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date, count) {
    return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

// Дни месяца с пустыми клетками в начале (неделя начинается с понедельника)
function getMonthDays(monthDate) {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const offset = (new Date(year, month, 1).getDay() + 6) % 7;
    const total = new Date(year, month + 1, 0).getDate();

    const days = Array.from({ length: offset }, () => null);
    for (let day = 1; day <= total; day += 1) {
        days.push(new Date(year, month, day));
    }

    return days;
}

export default function PeriodCalendar({
    start = null,
    end = null,
    onSelect,
    loading = false,
}) {
    const [viewDate, setViewDate] = useState(() => startOfMonth(start ?? new Date()));
    const months = useMemo(() => [viewDate, addMonths(viewDate, 1)], [viewDate]);

    // Порядок дат не важен: выделяем отрезок между началом и концом
    const rangeStart = start && end && end < start ? end : start;
    const rangeEnd = start && end && end < start ? start : end;

    function isSelected(day) {
        if (!rangeStart) return false;

        const last = rangeEnd ?? rangeStart;
        return day >= rangeStart && day <= last;
    }

    // Первый клик — начало периода, второй — конец; третий начинает новый период
    function handleDayClick(day) {
        if (loading || !onSelect) return;

        if (!start || end) {
            onSelect(day, null);
            return;
        }

        if (day < start) {
            onSelect(day, start);
            return;
        }

        onSelect(start, day);
    }

    function changeMonth(step) {
        setViewDate((current) => addMonths(current, step));
    }

    return (
        <SCalendar>
            <SWeekdays>
                {WEEKDAYS.map((day) => (
                    <SWeekday key={day}>{day}</SWeekday>
                ))}
            </SWeekdays>

            {months.map((month, index) => (
                <SMonth key={`${month.getFullYear()}-${month.getMonth()}`}>
                    <SMonthHead>
                        <SMonthTitle>
                            {MONTHS[month.getMonth()]} {month.getFullYear()}
                        </SMonthTitle>

                        {index === 0 && (
                            <SNavButtons>
                                <SNavButton
                                    type="button"
                                    aria-label="Предыдущий месяц"
                                    onClick={() => changeMonth(-1)}
                                >
                                    ‹
                                </SNavButton>
                                <SNavButton
                                    type="button"
                                    aria-label="Следующий месяц"
                                    onClick={() => changeMonth(1)}
                                >
                                    ›
                                </SNavButton>
                            </SNavButtons>
                        )}
                    </SMonthHead>

                    <SDays>
                        {getMonthDays(month).map((day, dayIndex) =>
                            day ? (
                                <SDay
                                    key={day.toISOString()}
                                    type="button"
                                    $selected={isSelected(day)}
                                    disabled={loading}
                                    onClick={() => handleDayClick(day)}
                                >
                                    {day.getDate()}
                                </SDay>
                            ) : (
                                <SDay
                                    key={`empty-${month.getFullYear()}-${month.getMonth()}-${dayIndex}`}
                                    as="span"
                                    $empty
                                />
                            ),
                        )}
                    </SDays>
                </SMonth>
            ))}
        </SCalendar>
    );
}