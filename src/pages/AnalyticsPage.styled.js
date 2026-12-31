// Стили страницы «Анализ расходов»
import styled from "styled-components";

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
        padding: 24px 0 111px;
    }
`;

// Контейнер страницы: как .container, но на мобильных без боковых отступов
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

// Заголовок страницы
export const STitle = styled.h1`
    margin: 0 0 37px;
    font-size: 32px;
    font-weight: 700;
    line-height: 39px;
    color: #000000;

    @media screen and (max-width: 600px) {
        font-size: 24px;
        line-height: 29px;
    }

    @media screen and (max-width: 375px) {
        margin-bottom: 24px;
        padding: 0 16px;
    }
`;

// Две колонки
export const SColumns = styled.div`
    display: grid;
    grid-template-columns: 379px 1fr;
    gap: 32px;
    align-items: start;
    max-height: 800px;

    @media screen and (max-width: 1024px) {
        grid-template-columns: 1fr;
    }

    @media screen and (max-width: 375px) {
        max-height: none;
    }
`;

// Белая карточка календаря (на мобильных скрыта — календарь на отдельном экране)
export const SCard = styled.section`
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px 32px 0px 32px;
    padding-left: 32px;
    padding-left: 32px;
    border-radius: 30px;
    background-color: #ffffff;
    box-shadow: 0 20px 67px -12px rgba(0, 0, 0, 0.13);
    box-sizing: border-box;
    height: 540px;
    overflow: hidden;

    @media screen and (max-width: 600px) {
        padding: 20px;
        border-radius: 20px;
    }

    @media screen and (max-width: 375px) {
        display: none;
    }
`;

// Белая карточка диаграммы; на мобильных — без карточки, просто блок на странице
export const SCardDiagram = styled.section`
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 27px;
    padding-left: 32px;
    padding-right: 32px;
    border-radius: 30px;
    background-color: #ffffff;
    box-shadow: 0 20px 67px -12px rgba(0, 0, 0, 0.13);
    box-sizing: border-box;

    @media screen and (max-width: 600px) {
        padding: 20px;
        border-radius: 20px;
    }

    @media screen and (max-width: 375px) {
        padding: 0 16px;
        border-radius: 0;
        background-color: transparent;
        box-shadow: none;
    }
`;

// Заголовок карточки периода (только десктопная версия)
export const SCardTitle = styled.h2`
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 29px;
    color: #000000;

    @media screen and (max-width: 600px) {
        font-size: 18px;
        line-height: 22px;
    }
`;

// Итоговая сумма за период
export const STotal = styled.p`
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    line-height: 39px;
    color: #000000;

    @media screen and (max-width: 600px) {
        font-size: 24px;
        line-height: 29px;
    }

    @media screen and (max-width: 375px) {
        font-size: 20px;
        line-height: 29px;
    }
`;

// Подпись с периодом
export const SPeriod = styled.p`
    margin: 0;
    font-size: 12px;
    line-height: 15px;
    color: #999999;

    @media screen and (max-width: 375px) {
        b {
            font-weight: 400;
        }
    }
`;

// Состояние загрузки или ошибки вместо диаграммы
export const SState = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 120px;
    font-size: 12px;
    line-height: 18px;
    text-align: center;
    color: ${({ $error }) => ($error ? "#f25050" : "#999999")};
`;

// Кнопка повтора запроса
export const SRetry = styled.button`
    padding: 0;
    border: none;
    background: transparent;
    font-family: inherit;
    font-size: 12px;
    color: #7334ea;
    text-decoration: underline;
    cursor: pointer;
`;

// Нижняя панель с кнопкой «Выбрать другой период» (мобильная версия)
export const SButtonBar = styled.div`
    display: none;

    @media screen and (max-width: 375px) {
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
    }
`;