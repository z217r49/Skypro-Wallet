// Стили поля ввода: три состояния (пусто / верно / неверно) + звёздочка ошибки
import styled from "styled-components";

// Обёртка поля — нужна для звёздочки, размеры поля не меняет
export const SInputWrap = styled.div`
  position: relative;
  width: 100%;
`;

// Цвет обводки по состоянию поля
function borderColor({ $state }) {
  if ($state === "valid") return "rgba(115, 52, 234, 1)";
  if ($state === "invalid") return "rgba(242, 80, 80, 1)";
  return "#999999";
}

// Цвет фона по состоянию поля
function backgroundColor({ $state }) {
  if ($state === "valid") return "#f1ebfd";
  if ($state === "invalid") return "rgba(255, 235, 235, 1)";
  if ($state === "idle") return "#ffffff";
  return "#f1ebfd";
}

// Поле: высота 39px, радиус 8px, рамка 0.5px, padding 0 12px — не меняются
export const SInput = styled.input`
  width: 100%;
  height: 39px;
  padding: 0 12px;
  box-sizing: border-box;
  border-radius: 6px;
  border: 0.5px solid ${borderColor};
  background-color: ${backgroundColor};
  outline: none;
  font-family: "Montserrat", Arial, Helvetica, sans-serif;
  font-size: 12px;
  line-height: 15px;
  color: #000000;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &::placeholder {
    font-family: "Montserrat", Arial, Helvetica, sans-serif;
    font-weight: 400;
    font-size: 12px;
    line-height: 15px;
    color: #999999;
  }

  &:focus {
    border-color: ${({ $state }) =>
      $state === "invalid" ? "rgba(242, 80, 80, 1)" : "rgba(115, 52, 234, 1)"};
  }
`;

// Слой со звёздочкой: повторяет текст поля, чтобы звёздочка встала сразу за ним
export const SMirror = styled.span`
  position: absolute;
  top: 50%;
  left: 12px;
  right: 12px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  overflow: hidden;
  pointer-events: none;
  font-family: "Montserrat", Arial, Helvetica, sans-serif;
  font-size: 12px;
  line-height: 15px;
  white-space: pre;
`;

// Невидимая копия текста — задаёт позицию звёздочки
export const SMirrorText = styled.span`
  visibility: hidden;
  white-space: pre;
`;

// Звёздочка сразу после введённого текста
export const SAsterisk = styled.span`
  margin-left: 4px;
  font-size: 12px;
  line-height: 15px;
  font-weight: 400;
  color: rgba(242, 80, 80, 1);
`;