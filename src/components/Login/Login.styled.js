// Стили формы входа
import styled from "styled-components";
import { Link } from "react-router-dom";

// Форма: поля в колонку
export const SForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;

    button {
        margin-top: 12px;
    }
`;

// Предупреждение об ошибке — между полями и кнопкой
export const SError = styled.p`
    margin: 0;
    text-align: center;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #f25050;
`;

// Футер карточки: «Нужно зарегистрироваться?»
export const SFooter = styled.div`
    text-align: center;
    font-size: 12px;
    font-weight: 400;
    line-height: 15px;
    color: #999999;
`;

// Ссылка «Регистрируйтесь здесь»
export const SFooterLink = styled(Link)`
    display: block;
    margin-top: 10px;
    font-size: 12px;
    font-weight: 400;
    line-height: 15px;
    color: #999999;
    text-decoration: underline;
`;