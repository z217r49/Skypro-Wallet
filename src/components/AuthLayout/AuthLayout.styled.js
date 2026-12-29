// Стили каркаса экранов авторизации
import styled from "styled-components";

// Фон экрана входа/регистрации
export const SWrapper = styled.div`
    width: 100%;
    background-color: #f4f5f6;

    @media screen and (max-width: 375px) {
        background-color: #ffffff;
    }
`;

// Центрирование карточки по вертикали и горизонтали.
    export const SCentered = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: ${({ $withHeader }) => ($withHeader ? "calc(100vh - 64px)" : "100vh")};
    padding: 16px;
    box-sizing: border-box;

    @media screen and (max-width: 375px) {
        min-height: 100vh;
        padding: 0;
        margin-top: ${({ $withHeader }) => ($withHeader ? "-52px" : "0")};
        padding-bottom: ${({ $withHeader }) => ($withHeader ? "25px" : "0")};
    }
`;

// Белая карточка с мягкой тенью
export const SCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
    max-width: 379px;
    padding: 32px;
    border-radius: 30px;
    background-color: #ffffff;
    box-shadow: 0 20px 67px -12px rgba(0, 0, 0, 0.13);
    box-sizing: border-box;

    @media screen and (max-width: 375px) {
        padding: 24px 16px;
        box-shadow: none;
    }
`;

// Заголовок карточки
export const STitle = styled.h2`
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 29px;
    text-align: center;
    color: #000000;
`;

// Футер карточки: текст и ссылка
export const SFooter = styled.div`
    text-align: center;
    font-size: 12px;
    font-weight: 400;
    line-height: 15px;
    color: #999999;  

    p {
        margin: 0;
    }

    a {
        font-size: 12px;
        font-weight: 400;
        line-height: 15px;
        color: #999999;
        text-decoration: underline;
    }
`;