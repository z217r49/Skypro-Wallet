// Стили шапки приложения
import styled, { css } from "styled-components";
import { NavLink } from "react-router-dom";

// Шапка: липкая, белая; на мобильных — светло-серая
export const SHeader = styled.header`
    position: sticky;
    top: 0;
    z-index: 10;
    background-color: #ffffff;

    @media screen and (max-width: 375px) {
        background-color: rgba(244, 245, 246, 1);
    }
`;

// Строка шапки: логотип — навигация — выход.
// На мобильных у страниц входа/регистрации шапка выше (64px, как в макете),
// у остальных экранов — 54px.
export const SInner = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    height: 64px;

    @media screen and (max-width: 375px) {
        height: ${({ $minimal }) => ($minimal ? "64px" : "54px")};
        gap: 0;
    }
`;

// Обёртка логотипа: на мобильных у обычных страниц логотип 109×14.
// Для страниц входа/регистрации (minimal) размер не трогаем.
export const SLogo = styled.div`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;

    @media screen and (max-width: 375px) {
        ${({ $compact }) =>
            $compact &&
            css`
                img {
                    width: 109px;
                    height: 14px;
                }
            `}
    }
`;

// Навигация по разделам на десктопе, по центру
export const SNav = styled.nav`
    display: flex;
    align-items: center;
    gap: 48px;
    margin: 0 auto;

    @media screen and (max-width: 375px) {
        display: none;
    }
`;

// Пункт навигации; активный — фиолетовый с подчёркиванием
export const SNavLink = styled(NavLink)`
    font-size: 14px;
    font-weight: 400;
    color: #999999;
    transition: color 0.2s ease;

    &:hover {
        color: #7334ea;
    }

    &.active {
        color: #7334ea;
        text-decoration: underline;
        text-underline-offset: 6px;
    }

    @media screen and (max-width: 600px) {
        font-size: 11px;
    }
`;

// Кнопка «Выйти»
export const SLogout = styled.button`
    padding-left: 95px;
    border: none;
    background: transparent;
    font-family: inherit;
    font-size: 14px;
    font-weight: 400;
    color: #999999;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover {
        color: #7334ea;
    }

    @media screen and (max-width: 375px) {
        padding-left: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 18px;
        font-size: 12px;
        font-weight: 600;
        line-height: 150%;
        color: #000000;
        text-align: center;

        &:hover {
            color: #7334ea;
        }
    }
`;

// Мобильная навигация: кнопка «Мои расходы» с выпадающим меню.
// Слева от неё — динамический зазор (margin-left: auto),
// справа до «Выйти» — фиксированные 20px.
export const SMobileNav = styled.div`
    position: relative;
    display: none;

    @media screen and (max-width: 375px) {
        display: flex;
        align-items: center;
        margin: 0 20px 0 auto;
    }
`;

// Кнопка-триггер меню в мобильной шапке
export const SMenuButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0;
    border: none;
    background: transparent;
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-size: 12px;
    font-weight: 600;
    line-height: 150%;
    letter-spacing: 0;
    text-align: center;
    color: rgba(115, 52, 234, 1);
    cursor: pointer;
`;

// Подпись мобильного меню
export const SMenuLabel = styled.span`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: auto;
    flex: none;
    height: 18px;
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-size: 12px;
    font-weight: 600;
    line-height: 150%;
    letter-spacing: 0;
    text-align: center;
    color: rgba(115, 52, 234, 1);
    text-decoration: underline;
    text-underline-offset: 4px;
    white-space: nowrap;
`;

// Стрелка справа от «Мои расходы»
export const SArrowIcon = styled.img`
    display: block;
    width: 7px;
    height: 7px;
    flex-shrink: 0;
`;

// Позиционирование выпадающего меню под кнопкой, сразу под шапкой
export const SDropdown = styled.div`
    position: absolute;
    top: calc(100% + 11px);
    left: 30%;
    transform: translateX(-50%);
    z-index: 20;
`;