// Шапка приложения: логотип, навигация и кнопка «Выйти».
import { useNavigate } from "react-router-dom";

import Logo from "../Logo/Logo";
import { signOut } from "../../utils/auth";
import { SHeader, SInner, SNav, SNavLink, SLogout } from "./Header.styled";

export default function Header() {
    const navigate = useNavigate();

    // ВРЕМЕННО: выход без API — чистим флаг и уходим на вход
    function handleLogout() {
        signOut();
        navigate("/login");
    }

    return (
        <SHeader>
            <SInner className="container">
                <Logo />

                <SNav>
                    <SNavLink to="/expenses" style={{ fontWeight: 600 }}>Мои расходы</SNavLink>
                    <SNavLink to="/analytics">Анализ расходов</SNavLink>
                </SNav>

                <SLogout type="button" onClick={handleLogout}>
                    Выйти
                </SLogout>
            </SInner>
        </SHeader>
    );
}