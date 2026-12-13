// Стили календаря периода
import styled from "styled-components";

// Календарь: дни недели + два месяца
export const SCalendar = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
`;

// Строка дней недели
export const SWeekdays = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    border-bottom: 0.5px solid rgba(153, 153, 153, 1);
    margin-bottom: 7px;
`;

// Название дня недели
export const SWeekday = styled.span`
    font-size: 10px;
    color: #999999;
    text-align: center;
`;

// Месяц: заголовок + сетка дней
export const SMonth = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

// Заголовок месяца: название и переключение месяцев
export const SMonthHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
`;

// Название месяца
export const SMonthTitle = styled.p`
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #000000;
`;

// Пара стрелок для переключения месяцев
export const SNavButtons = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
`;

// Стрелка переключения месяца
export const SNavButton = styled.button`
    width: 20px;
    height: 20px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    font-family: inherit;
    font-size: 16px;
    line-height: 1;
    color: #999999;
    cursor: pointer;
    transition: color 0.2s ease, background-color 0.2s ease;

    &:hover {
        color: #7334ea;
        background-color: #f1ebfd;
    }
`;

// Сетка дней месяца
export const SDays = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
`;

// День месяца; выбранный — фиолетовый круг
export const SDay = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: 50%;
    font-family: inherit;
    font-size: 12px;
    color: #000000;
    background-color: #F4F5F6;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;

    &:hover {
        background-color: #f1ebfd;
        color: #7334ea;
    }

    &:disabled {
        cursor: default;
    }

    ${({ $selected }) =>
        $selected &&
        `
        background-color: #F1EBFD;
        color: #7334EA;
    `}

    ${({ $empty }) =>
        $empty &&
        `
        visibility: hidden;
    `}

    @media screen and (max-width: 600px) {
        width: 24px;
        height: 24px;
    }
`;