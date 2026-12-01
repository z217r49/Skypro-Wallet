// Стили страницы 404
import styled from "styled-components";

// Центрирование содержимого на весь экран
export const SWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 100vh;
    padding: 16px;
    background-color: #f4f5f6;
    text-align: center;
`;

// Крупный код ошибки
export const SCode = styled.p`
    font-size: 64px;
    font-weight: 700;
    line-height: 1;
    color: #7334ea;
`;

// Пояснение
export const SText = styled.p`
    font-size: 16px;
    color: #999999;
`;

// Ссылка назад
export const SLink = styled.a`
    margin-top: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #7334ea;
    text-decoration: underline;
`;