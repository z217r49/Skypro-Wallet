// Стили выпадающего меню навигации
import styled from "styled-components";
import { Link } from "react-router-dom";

// Панель выпадающего меню: белая карточка 138×110
export const SMenu = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 8px;
    width: 138px;
    height: 110px;
    padding: 10px;
    box-sizing: border-box;
    border: 0.5px solid rgba(153, 153, 153, 1);
    border-radius: 6px;
    box-shadow: 0px 20px 67px -12px rgba(0, 0, 0, 0.13);
    background: var(--Skyeng-b2b-White, rgba(255, 255, 255, 1));
`;

// Пункт меню — кнопка-ссылка 
export const SItem = styled(Link)`
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
    flex: none;
    width: auto;
    height: 26px;
    padding: 7px 14px;
    /* box-sizing: border-box; */
    border-radius:24px;
    background-color: ${({ $active }) => ($active ? "#f1ebfd" : "#f4f5f6")};
    text-decoration: none;
`;

// Текст пункта меню
export const SText = styled.span`
    display: flex;
    align-items: center;
    justify-content: center; 
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-size: 10px;
    font-weight: 400;
    font-style: normal;
    line-height: 12px;
    text-align: center;
    white-space: nowrap;
    color: ${({ $active }) =>
        $active ? "rgba(115, 52, 234, 1)" : "#000000"};
`;