// Стили мобильного экрана добавления расхода
import styled from "styled-components";
import { Link } from "react-router-dom";

// Фон страницы
export const SPage = styled.div`
    min-height: 100vh;
    background-color: #ffffff;
`;

// Отступы контента под шапкой; запас снизу под закреплённую кнопку
export const SMain = styled.main`
    padding: 24px 0 111px;
`;

// Контент экрана: на мобильном во всю ширину, на широком — колонка 375px
export const SContent = styled.div`
    width: 100%;
    max-width: 375px;
    margin: 0 auto;
    padding: 0 16px;
    box-sizing: border-box;
`;

// Ссылка-хлебная крошка «Мои расходы»
export const SBreadcrumb = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-size: 10px;
    font-weight: 400;
    line-height: 12px;
    color: #999999;
    text-decoration: none;
`;

// Значок перед «Мои расходы»: левая часть логотипа, приглушённая до серого
export const SBreadcrumbIcon = styled.span`
    display: inline-block;
    width: 10px;
    height: 10px;
    overflow: hidden;
    flex-shrink: 0;

    img {
        display: block;
        width: auto;
        height: 10px;
        opacity: 0.4;
    }
`;

// Заголовок экрана
export const STitle = styled.h1`
    margin: 12px 0 24px;
    font-size: 24px;
    font-weight: 700;
    line-height: 29px;
    color: #000000;
`;