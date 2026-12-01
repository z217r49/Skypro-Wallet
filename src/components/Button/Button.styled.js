// Стили кнопки
import styled, { css } from "styled-components";

// Базовая кнопка
export const SButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 39px;
    padding: 0 16px;
    border: none;
    border-radius: 8px;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    line-height: 21px;
    transition: background-color 0.2s ease, color 0.2s ease;

    /* Основная кнопка — фиолетовая */
    ${({ $variant }) =>
    $variant === "primary" &&
    css`
            background-color: #7334ea;
            color: #ffffff;

            &:hover {
                background-color: #5a24c4;
            }

            &:disabled {
                background-color: #999999;
                cursor: not-allowed;
            }
        `}
`;