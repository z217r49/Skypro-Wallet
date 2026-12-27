// Шапка приложения: логотип, навигация и кнопка «Выйти».
import { useAuth } from "../../hooks/useAuth";
import Logo from "../Logo/Logo";
import { SHeader, SInner, SNav, SNavLink, SLogout } from "./Header.styled";

export default function Header() {
    const { logout } = useAuth();

    return (
        <SHeader>
            <SInner className="container">
                <Logo />

                <SNav>
                    <SNavLink to="/expenses" style={{ fontWeight: 600 }}>Мои расходы</SNavLink>
                    <SNavLink to="/analytics">Анализ расходов</SNavLink>
                </SNav>

                <SLogout type="button" onClick={logout}>
                    Выйти
                </SLogout>
            </SInner>
        </SHeader>
    );
}