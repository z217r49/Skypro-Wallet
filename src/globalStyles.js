// Глобальные стили: сброс, шрифт, каркас документа и контейнер макета
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    }

  *:before,
  *:after {
    box-sizing: border-box;
    }

    a,
    a:visited {
    text-decoration: none;
    cursor: pointer;
    color: inherit;
    }

    button {
    cursor: pointer;
    outline: none;
    }

    ul li {
    list-style: none;
    }

    input,
    button,
    textarea,
    select {
    font-family: inherit;
    }

  /* Каркас документа */
    html,
    body,
    #root {
    width: 100%;
    min-height: 100%;
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    color: #000000;
    background-color: #f4f5f6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    }

  /* Контейнер макета*/
    .container {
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
    }
`;