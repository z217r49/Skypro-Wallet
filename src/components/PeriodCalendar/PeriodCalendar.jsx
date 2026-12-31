// Календарь периода: два месяца и выбор диапазона дат.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
    SCalendarWrap,
    SCalendar,
    SScrollbarThumb,
    SWeekdays,
    SWeekday,
    SMonth,
    SMonthHead,
    SMonthTitle,
    SDays,
    SDay,
} from "./PeriodCalendar.styled";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const SCROLLBAR_HEIGHT = 100;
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
    const scrollRef = useRef(null);
    const weekdaysRef = useRef(null);
    const [scrollbar, setScrollbar] = useState({ visible: false, top: 0 });

    // Свой бегунок: позиция считается от начала области с числами (под днями недели)
    const updateScrollbar = useCallback(() => {
        const node = scrollRef.current;
        if (!node) return;

        const maxScroll = node.scrollHeight - node.clientHeight;
        if (maxScroll <= 0) {
            setScrollbar({ visible: false, top: 0 });
            return;
        }

        const weekdays = weekdaysRef.current;
        const weekdaysHeight = weekdays
            ? weekdays.offsetHeight + (parseFloat(getComputedStyle(weekdays).marginBottom) || 0)
            : 0;
        const track = Math.max(node.clientHeight - weekdaysHeight - SCROLLBAR_HEIGHT, 0);

        setScrollbar({
            visible: true,
            top: weekdaysHeight + (node.scrollTop / maxScroll) * track,
        });
    }, []);

    useEffect(() => {
        updateScrollbar();

        const node = scrollRef.current;
        if (!node) return undefined;

        const observer = new ResizeObserver(updateScrollbar);
        observer.observe(node);
        window.addEventListener("resize", updateScrollbar);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateScrollbar);
        };
    }, [updateScrollbar, months]);

    function handleThumbPointerDown(event) {
        const node = scrollRef.current;
        if (!node) return;

        const weekdays = weekdaysRef.current;
        const weekdaysHeight = weekdays
            ? weekdays.offsetHeight + (parseFloat(getComputedStyle(weekdays).marginBottom) || 0)
            : 0;
        const track = node.clientHeight - weekdaysHeight - SCROLLBAR_HEIGHT;
        const maxScroll = node.scrollHeight - node.clientHeight;
        if (track <= 0 || maxScroll <= 0) return;

        event.preventDefault();
        const startY = event.clientY;
        const startTop = scrollbar.top;

        function handlePointerMove(moveEvent) {
            const nextTop = Math.min(
                Math.max(startTop + moveEvent.clientY - startY, weekdaysHeight),
                weekdaysHeight + track,
            );
            node.scrollTop = ((nextTop - weekdaysHeight) / track) * maxScroll;
        }

        function handlePointerUp() {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
            window.removeEventListener("pointercancel", handlePointerUp);
        }

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
        window.addEventListener("pointercancel", handlePointerUp);
    }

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
        <SCalendarWrap>
            <SCalendar ref={scrollRef} onScroll={updateScrollbar}>
                <SWeekdays ref={weekdaysRef}>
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

                            {/* {index === 0 && (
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
                            )} */}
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

            {scrollbar.visible && (
                <SScrollbarThumb
                    aria-hidden="true"
                    style={{ top: `${scrollbar.top}px` }}
                    onPointerDown={handleThumbPointerDown}
                />
            )}
        </SCalendarWrap>
    );
}