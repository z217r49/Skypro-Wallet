// Стили столбчатой диаграммы
import styled from "styled-components";

// Диаграмма:
export const SChart = styled.div`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 32px;
    width: 100%;
    padding-top: 13px;
    padding-bottom: 16px;
    box-sizing: border-box;

    @media screen and (max-width: 600px) {
        gap: 8px;
    }

    @media screen and (max-width: 375px) {
        gap: 6px;
    }
`;

// Один столбец: сумма, полоса, подпись; ширина колонки = ширине столбца 94px, между ними 12px
export const SChartItem = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    width: 94px;

    @media screen and (max-width: 600px) {
        flex: 1;
        width: auto;
    }

    @media screen and (max-width: 375px) {
        min-width: 0;
    }
`;

// Сумма над столбцом
export const SChartValue = styled.span`
    font-size: 16px;
    font-weight: 600;
    line-height: 20px;
    color: #000000;
    white-space: nowrap;

    @media screen and (max-width: 600px) {
        font-size: 9px;
    }

    @media screen and (max-width: 375px) {
        font-size: 10px;
        line-height: 12px;
    }
`;

// Полоса столбца: высота задаётся долей от максимальной высоты,
// на мобильных максимальная высота — 332px по макету
export const SChartBar = styled.div`
    width: 100%;
    height: calc(var(--bar-ratio) * 328px);
    border-radius: 12px;

    @media screen and (max-width: 375px) {
        height: calc(var(--bar-ratio) * 332px);
        border-radius: 6px;
    }
`;

// Подпись категории
export const SChartLabel = styled.span`
    font-size: 12px;
    font-weight: 400;
    line-height: 15px;
    color: rgba(0, 0, 0, 1);
    text-align: center;

    @media screen and (max-width: 600px) {
        font-size: 9px;
    }

    @media screen and (max-width: 375px) {
        display: block;
        max-width: 100%;
        overflow: hidden;
        font-family: "Montserrat", Arial, Helvetica, sans-serif;
        font-style: normal;
        font-size: 10px;
        font-weight: 400;
        line-height: 12px;
        letter-spacing: 0;
        color: rgba(0, 0, 0, 1);
        text-align: center;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;