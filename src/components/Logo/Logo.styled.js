// Стили логотипа
import styled from "styled-components";
import { Link } from "react-router-dom";

// Ссылка-обёртка логотипа
export const SLogoLink = styled(Link)`
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
`;

// Картинка логотипа; на мобильных меньше — 109×14
export const SLogoImg = styled.img`
    display: block;
    width: 143px;
    height: 19px;

    @media screen and (max-width: 375px) {
        width: 144px;
        height: 19px;
    }
`;