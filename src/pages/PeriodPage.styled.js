// Стили мобильного экрана выбора периода
import styled from "styled-components";
import { Link } from "react-router-dom";

// Фон страницы
export const SPage = styled.div`
    min-height: 100vh;
    background-color: #ffffff;

    @media screen and (max-width: 375px) {
        background-color: #ffffff;
        display: flex;
        flex-direction: column;
        height: 100vh;
        height: 100dvh;
        min-height: 100vh;
        min-height: 100dvh;
        overflow: hidden;

        > header {
            flex-shrink: 0;
        }
    }
`;

// Отступы контента под шапкой; запас снизу под закреплённую кнопку
export const SMain = styled.main`
    padding: 24px 0 111px;

    @media screen and (max-width: 375px) {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
    }
`;

// Контент экрана: колонка 375px по центру
export const SContent = styled.div`
    width: 100%;
    max-width: 375px;
    margin: 0 auto;
    padding: 0 16px;
    box-sizing: border-box;

    @media screen and (max-width: 375px) {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
    }
`;

// Ссылка-хлебная крошка «Анализ расходов»
export const SBreadcrumb = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-size: 12px;
    font-weight: 600;
    line-height: 150%;
    color: #999999 !important;
    text-decoration: none;
`;

// Значок перед «Анализ расходов»: левая часть логотипа, приглушённая до серого
export const SBreadcrumbIcon = styled.span`
    display: inline-block;
    width: 14px;
    height: 14px;
    overflow: hidden;
    flex-shrink: 0;

    img {
        display: block;
        width: 14px;
        height: 14px;
    }
`;

// Заголовок экрана
export const STitle = styled.h1`
    margin: 10px 0 24px;
    font-size: 24px;
    font-weight: 700;
    line-height: 29px;
    color: #000000;

    @media screen and (min-width: 376px) {
        display: none;
    }
`;

// Нижняя панель с кнопкой «Выбрать период»
export const SButtonBar = styled.div`
    position: fixed;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    z-index: 5;
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 375px;
    height: 87px;
    padding: 24px 16px;
    background-color: #ffffff;
    box-shadow: 0 -20px 67px -12px rgba(0, 0, 0, 0.13);
    box-sizing: border-box;
`;