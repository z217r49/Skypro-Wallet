// Стили таблицы расходов
import styled, { css } from "styled-components";

// Общая сетка для шапки и строк: Описание | Категория | Дата | Сумма | удаление
const gridColumns = css`
    display: grid;
    grid-template-columns: 1.1fr 1.1fr 1.1fr 1fr 44px;
    gap: 12px;
    align-items: center;
    padding-top: 4px;

    @media screen and (max-width: 600px) {
        grid-template-columns: 1.2fr 1fr 0.9fr 24px;
        gap: 8px;
        font-size: 10px;
    }

    @media screen and (max-width: 375px) {
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 16px;
        font-size: 12px;
        line-height: 15px;        

        > * {
            white-space: nowrap;
        }

        > *:nth-child(5) {
            display: none;
        }

        /* Первые две колонки — текст прижимается влево */
        > *:nth-child(1),
        > *:nth-child(2) {
        justify-self: start;
        white-space: normal;
    }

        /* Последние две колонки — текст прижимается вправо */
       > *:nth-child(3),
        > *:nth-child(4) {
        justify-self: end;
        white-space: normal;
    }
}
`;

// Шапка таблицы
export const SHead = styled.div`
    ${gridColumns}
    padding-bottom: 15px;
    font-size: 12px;
    line-height: 15px;
    color: #999999;

    @media screen and (max-width: 375px) {
        font-size: 10px;
        line-height: 12px;
        justify-items: center;
        padding: 0 18px 5px;
        margin-bottom: 9px;
        border-bottom: 0.5px solid rgba(153, 153, 153, 1);
    }
`;

// Строка расхода
export const SRow = styled.div`
    ${gridColumns}
    padding-bottom: 1px;
    font-size: 12px;
    line-height: 15px;
    color: #000000;

    @media screen and (max-width: 375px) {
        font-size: 10px;
        line-height: 12px;
        padding: 5px 16px;
        margin-bottom: 6px;
        cursor: pointer;
        background-color: ${({ $selected }) => ($selected ? "#f1ebfd" : "transparent")};
        color: ${({ $selected }) => ($selected ? "#7334ea" : "#000000")};
        transition: background-color 0.2s ease, color 0.2s ease;
    }
`;

// Кнопка удаления строки (десктоп)
export const SDelete = styled.button`
    display: inline-flex;
    align-items: center;
    /* justify-content: center; */
    width: 24px;
    height: 24px;
    padding-left: 32px;
    padding-top: 2px;
    border: none;
    background: transparent;
    color: #999999;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover {
        color: #f25050;
    }

    &:disabled {
        opacity: 0.4;
        cursor: wait;
    }
`;

// Иконка корзины
export const SDeleteIcon = styled.img`
    display: block;
    width: 12px;
    height: 12px;
`;

// Заглушка для пустого списка
export const SEmpty = styled.p`
    padding: 24px 0;
    font-size: 12px;
    color: #999999;
    text-align: center;

    @media screen and (max-width: 375px) {
        padding: 24px 16px;
    }
`;

// Состояние загрузки или ошибки вместо строк
export const SState = styled.div`
    padding: 24px 0;
    font-size: 12px;
    line-height: 18px;
    text-align: center;
    color: ${({ $error }) => ($error ? "#f25050" : "#999999")};

    @media screen and (max-width: 375px) {
        padding: 24px 16px;
    }
`;

// Кнопка повтора запроса
export const SRetry = styled.button`
    display: block;
    margin: 8px auto 0;
    padding: 0;
    border: none;
    background: transparent;
    font-family: inherit;
    font-size: 12px;
    color: #7334ea;
    text-decoration: underline;
    cursor: pointer;
`;

// Сообщение о неудачном действии (например, при удалении)
export const SNotice = styled.p`
    margin: 0 0 8px;
    font-size: 12px;
    line-height: 15px;
    text-align: center;
    color: #f25050;

    @media screen and (max-width: 375px) {
        margin: 0 0 8px;
        padding: 0 16px;
    }
`;