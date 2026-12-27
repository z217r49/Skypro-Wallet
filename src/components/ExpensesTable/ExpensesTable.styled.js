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

        /* На мобильных скрываем колонку «Дата» */
        > *:nth-child(3) {
            display: none;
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
`;

// Строка расхода
export const SRow = styled.div`
    ${gridColumns}
    padding-bottom: 1px;
    font-size: 12px;
    line-height: 15px;
    color: #000000;
`;

// Кнопка удаления строки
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
`;

// Состояние загрузки или ошибки вместо строк
export const SState = styled.div`
    padding: 24px 0;
    font-size: 12px;
    line-height: 18px;
    text-align: center;
    color: ${({ $error }) => ($error ? "#f25050" : "#999999")};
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
`;