// Форматирование дат и сумм: для интерфейса и для API.

// Дата из API («2025-12-11T21:00:00.000Z») — в локальном времени, «11.12.2025»
export function formatDate(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
}

// Сумма: 3500 → «3 500 ₽»
export function formatSum(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "0 ₽";

    return `${number.toLocaleString("ru-RU")} ₽`;
}

// Разбор даты из поля ввода: ДД.ММ.ГГГГ, ДД/ММ/ГГГГ или ГГГГ-ММ-ДД
export function parseDateInput(value) {
    const text = String(value ?? "").trim();
    if (!text) return null;

    let day;
    let month;
    let year;

    let match = text.match(/^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})$/);

    if (match) {
        day = Number(match[1]);
        month = Number(match[2]);
        year = Number(match[3]);
    } else {
        match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!match) return null;

        year = Number(match[1]);
        month = Number(match[2]);
        day = Number(match[3]);
    }

    const date = new Date(year, month - 1, day);
    const isRealDate =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    return isRealDate ? date : null;
}

// API принимает дату как «М-Д-ГГГГ» без ведущих нулей: 6-1-2025
export function toApiDate(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";

    return `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`;
}

export function isSameDay(left, right) {
    return (
        left.getFullYear() === right.getFullYear() &&
        left.getMonth() === right.getMonth() &&
        left.getDate() === right.getDate()
    );
}

// Подпись периода: «29 июля 2024 — 4 августа 2024» или «всё время»
export function formatPeriod(start, end) {
    if (!start) return "всё время";

    const formatter = new Intl.DateTimeFormat("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    // Intl добавляет «г.» — в макете подпись без него
    const formatOne = (date) => formatter.format(date).replace(/\s*г\.$/, "");

    if (!end || isSameDay(start, end)) {
        return formatOne(start);
    }

    return `${formatOne(start)} — ${formatOne(end)}`;
}