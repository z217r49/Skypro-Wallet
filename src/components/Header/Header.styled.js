// Стили шапки приложения
import styled from "styled-components";
import { NavLink } from "react-router-dom";

// Липкая белая шапка
export const SHeader = styled.header`
    position: sticky;
    top: 0;
    z-index: 10;
    background-color: #ffffff;

        @media screen and (max-width: 375px) {
        background-color: #F4F5F6;
    }
`;

// Строка шапки: логотип — навигация — выход
export const SInner = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    height: 64px;

    /* @media screen and (max-width: 600px) {
        height: 56px;
        gap: 8px;
    } */
`;

// Навигация по разделам, по центру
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
        display: none;
    }
`;