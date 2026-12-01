// Стили страницы «Мои расходы»
import styled from "styled-components";

// Фон страницы на всю высоту
export const SPage = styled.div`
    min-height: 100vh;
    background-color: #f4f5f6;
`;

// Отступы контента под шапкой
export const SMain = styled.main`
    padding: 40px 0 64px;

    @media screen and (max-width: 600px) {
        padding: 24px 0 40px;
    }
`;

// Заголовок страницы
export const STitle = styled.h1`
    margin-bottom: 37px;
    font-size: 32px;
    font-weight: 700;
    line-height: 39px;
    color: #000000;

    @media screen and (max-width: 600px) {
        font-size: 24px;
        line-height: 29px;
    }
`;

// Две колонки
export const SColumns = styled.div`
    display: grid;
    grid-template-columns: 1fr 379px;
    gap: 34px;
    align-items: start;

    @media screen and (max-width: 1024px) {
        grid-template-columns: 1fr;
    }
`;

// Белая карточка
export const SCard = styled.section`
    display: flex;
    flex-direction: column;
    gap: 27px;
    padding-top: 32px;
    padding-left: 30px;
    padding-right: 34px;
    padding-bottom: 2px;
    border-radius: 30px;
    background-color: #ffffff;
    box-shadow: 0 20px 67px -12px rgba(0, 0, 0, 0.13);
    box-sizing: border-box;

    @media screen and (max-width: 600px) {
        padding: 20px;
        border-radius: 20px;
    }
`;

// Заголовок карточки
export const SCardTitle = styled.h2`
    margin: 0;
    padding-left: 2px;
    font-size: 24px;
    font-weight: 700;
    line-height: 29px;
    color: #000000;

    @media screen and (max-width: 600px) {
        font-size: 18px;
        line-height: 22px;
    }
`;