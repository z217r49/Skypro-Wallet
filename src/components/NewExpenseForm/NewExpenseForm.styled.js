// Стили формы добавления расхода
import styled from "styled-components";

// Форма: поля в колонку
export const SForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 27px;
    width: 100%;
    padding-left: 2px;
`;

// Группа «подпись + поле»
export const SField = styled.div`
    display: flex;
    flex-direction: column;
    gap: 18px;
`;

// Подпись поля
export const SLabel = styled.label`
    font-size: 16px;
    font-weight: 600;
    line-height: 15px;
    color: #000000;
`;

// Категории: чипы по ширине текста, прижаты друг к другу и идут по два в ряд (как в макете).
// max-width — ширина блока категорий по макету: при ней в строку встают ровно два чипа.
export const SChips = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    max-width: 313px;
`;

// Чип категории: иконка + название; активный — фиолетовый
export const SChip = styled.button`
    display: flex;
    align-items: center;
    gap: 12px;
    height: 31px;
    padding: 0 20px;
    border: none;
    border-radius: 30px;
    background-color: ${({ $active }) => ($active ? "#f1ebfd" : "#f4f5f6")};
    font-family: inherit;
    font-size: 12px;
    line-height: 15px;
    color: ${({ $active }) => ($active ? "#7334ea" : "#000000")};
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;

    &:hover {
        background-color: ${({ $active }) => ($active ? "#f1ebfd" : "#ececf0")};
    }

    &:disabled {
        opacity: 0.6;
        cursor: wait;
    }
`;

// Иконка категории: инлайновый SVG, цвет наследуется от чипа (currentColor)
export const SChipIcon = styled.span`
    display: block;
    flex: none;
    width: ${({ $width }) => `${$width}px`};
    height: ${({ $height }) => `${$height}px`};

    svg {
        display: block;
        width: 100%;
        height: 100%;
    }
`;

// Ошибка формы: подсказка над кнопкой
export const SError = styled.p`
    margin: 0;
    font-size: 12px;
    font-weight: 400;
    line-height: 15px;
    text-align: center;
    color: #f25050;
`;