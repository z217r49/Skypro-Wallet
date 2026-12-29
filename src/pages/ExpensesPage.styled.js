// Стили страницы «Мои расходы»
import styled from "styled-components";
import { Link } from "react-router-dom";

// Фон страницы: на мобильных белый
export const SPage = styled.div`
    min-height: 100vh;
    background-color: #f4f5f6;

    @media screen and (max-width: 375px) {
        background-color: #ffffff;
    }
`;

// Отступы контента под шапкой
export const SMain = styled.main`
    padding: 40px 0 64px;

    @media screen and (max-width: 600px) {
        padding: 24px 0 40px;
    }

    @media screen and (max-width: 375px) {
        padding: 22px 0 111px;
    }
`;

// Контейнер страницы: как .container, но на мобильных без боковых отступов,
// чтобы список расходов и разделитель шапки таблицы были во всю ширину экрана
export const SContainer = styled.div`
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 120px;

    @media screen and (max-width: 1200px) {
        padding: 0 32px;
    }

    @media screen and (max-width: 600px) {
        padding: 0 16px;
    }

    @media screen and (max-width: 375px) {
        padding: 0;
    }
`;

// Строка заголовка: заголовок и ссылка «Новый расход»
export const SHeadRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 37px;

    @media screen and (max-width: 375px) {
        margin-bottom: 22px;
        padding: 0 16px;
    }
`;

// Заголовок страницы
export const STitle = styled.h1`
    margin: 0;
    font-size: 32px;
    font-weight: 700;
    line-height: 39px;
    color: #000000;

    @media screen and (max-width: 600px) {
        font-size: 24px;
        line-height: 29px;
    }
`;

// Ссылка «Новый расход» с плюсом — только в мобильной версии
export const SNewExpenseLink = styled(Link)`
    display: none;

    @media screen and (max-width: 375px) {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        font-family: "Montserrat", Arial, Helvetica, sans-serif;
        font-size: 12px;
        font-weight: 600;
        line-height: 15px;
        color: #000000;
        text-decoration: none;
        white-space: nowrap;
        padding-top: 7px;
    }
`;

// Значок плюса в чёрном кружке
export const SNewExpenseIcon = styled.img`
    display: block;
    width: 14px;
    height: 14px;
    margin-right: 6px;
    flex-shrink: 0;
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

    @media screen and (max-width: 375px) {
        padding: 0;
        border-radius: 0;
        background-color: transparent;
        box-shadow: none;
        gap: 0;
    }
`;

// Карточка формы «Новый расход» — на мобильных скрыта (форма на отдельном экране)
export const SFormCard = styled(SCard)`
    @media screen and (max-width: 375px) {
        display: none;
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

    @media screen and (max-width: 375px) {
        display: none;
    }
`;

// Нижняя панель с кнопкой удаления выбранного расхода (мобильная версия)
export const SDeleteBar = styled.div`
    display: none;

    @media screen and (max-width: 375px) {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 5;
        display: flex;
        align-items: center;
        height: 87px;
        padding: 24px 16px;
        background-color: #ffffff;
        box-shadow: 0 -20px 67px -12px rgba(0, 0, 0, 0.13);
        box-sizing: border-box;
    }
`;

// Текст кнопки «Удалить расход» по макету
export const SDeleteButtonText = styled.span`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: 101px;
    height: 15px;
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-size: 12px;
    font-weight: 600;
    line-height: 15px;
    letter-spacing: 0;
    text-align: center;
    color: rgba(255, 255, 255, 1);
`;