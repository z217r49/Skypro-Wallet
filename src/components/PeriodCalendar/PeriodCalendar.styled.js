// Стили календаря периода
import styled from "styled-components";

// Обёртка календаря: ограничивает высоту и держит бегунок у правого края
export const SCalendarWrap = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    width: 100%;
    
    @media screen and (min-width: 601px) {
        width: calc(100% + 32px);
        margin-right: -32px;
        padding-right: 32px;
        margin-bottom: -26px;
    }

    /* На мобильной странице — к правому краю экрана, в паддинг контента */
    @media screen and (max-width: 375px) {
        width: calc(100% + 16px);
        margin-right: -16px;
        padding-right: 16px;
        margin-bottom: -24px;
        max-height: calc(100vh - 246px);
        max-height: calc(100dvh - 246px);
    }
`;

// Календарь: дни недели + два месяца
export const SCalendar = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: 100%;
    flex: 1;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    /* Системный скроллбар скрыт — бегунок рисуем сами по макету */
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
        display: none;
        width: 0;
        height: 0;
    }

    @media screen and (min-width: 376px) {
        gap: 24px;
    }
`;

// Бегунок вертикальной прокрутки по макету
export const SScrollbarThumb = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    z-index: 2;
    width: 6px;
    height: 100px;
    border-radius: 30px;
    background: rgba(217, 217, 217, 1);
    cursor: grab;
    touch-action: none;
    user-select: none;

    &:active {
        cursor: grabbing;
    }
`;

// Строка дней недели
export const SWeekdays = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    border-bottom: 0.5px solid rgba(153, 153, 153, 1);
    margin-bottom: 7px;
    position: sticky;
    top: 0;
    z-index: 1;
    background-color: #ffffff;
    
        @media screen and (max-width: 376px) {
        padding-bottom: 8px;
    }
`;

// Название дня недели
export const SWeekday = styled.span`
    font-size: 10px;
    color: #999999;
    text-align: center;

    @media screen and (max-width: 375px) {
        text-transform: lowercase;
    }
`;

// Месяц: заголовок + сетка дней
export const SMonth = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

        @media screen and (max-width: 375px) {
        padding-bottom: 12px;
    }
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

    @media screen and (max-width: 375px) {
        width: 100%;
        height: auto;
        aspect-ratio: 1 / 1;
        font-size: 12px;
    }
`;