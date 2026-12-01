// Календарь периода: два месяца с сеткой дней.
import {
    SCalendar,
    SWeekdays,
    SWeekday,
    SMonth,
    SMonthTitle,
    SDays,
    SDay,
} from "./PeriodCalendar.styled";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const JULY = Array.from({ length: 31 }, (_, i) => i + 1);
const AUGUST = Array.from({ length: 31 }, (_, i) => i + 1);

// Попадает ли день в выделенный диапазон
function isSelected(month, day) {
    if (month === "july") {
        return day >= 29;
    }
    return day <= 4;
}

export default function PeriodCalendar() {
    return (
        <SCalendar>
            <SWeekdays>
                {WEEKDAYS.map((day) => (
                    <SWeekday key={day}>{day}</SWeekday>
                ))}
            </SWeekdays>

            <SMonth>
                <SMonthTitle>Июль 2024</SMonthTitle>
                <SDays>
                    {JULY.map((day) => (
                        <SDay key={`july-${day}`} $selected={isSelected("july", day)}>
                            {day}
                        </SDay>
                    ))}
                </SDays>
            </SMonth>

            <SMonth>
                <SMonthTitle>Август 2024</SMonthTitle>
                <SDays>
                    <SDay $empty />
                    <SDay $empty />
                    <SDay $empty />
                    {AUGUST.map((day) => (
                        <SDay key={`august-${day}`} $selected={isSelected("august", day)}>
                            {day}
                        </SDay>
                    ))}
                </SDays>
            </SMonth>
        </SCalendar>
    );
}