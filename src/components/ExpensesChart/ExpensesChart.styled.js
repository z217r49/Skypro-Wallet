// Стили столбчатой диаграммы
import styled from "styled-components";

// Диаграмма: столбцы прижаты к низу, распределены по карточке, зазор не меньше 32px,
// снизу 44px до края карточки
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
`;

// Полоса столбца: ширина 94px, скругление 12px со всех сторон
export const SChartBar = styled.div`
    width: 100%;
    height: 328px;
    border-radius: 12px;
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
`;