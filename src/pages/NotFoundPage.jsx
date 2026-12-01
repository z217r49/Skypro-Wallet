// Страница 404: показывается на любой неизвестный маршрут
import { Link } from "react-router-dom";
import { SWrapper, SCode, SText, SLink } from "./NotFoundPage.styled";

export default function NotFoundPage() {
    return (
        <SWrapper>
            <SCode>404</SCode>
            <SText>Такой страницы нет</SText>
            <SLink as={Link} to="/login">
                Вернуться на страницу входа
            </SLink>
        </SWrapper>
    );
}