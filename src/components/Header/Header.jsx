// Шапка приложения: логотип, навигация, мобильное выпадающее меню и кнопка «Выйти».
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import arrowIcon from "../../assets/arrow.svg";
import { useAuth } from "../../hooks/useAuth";
import DropdownMenu from "../DropdownMenu/DropdownMenu";
import Logo from "../Logo/Logo";
import {
    SHeader,
    SInner,
    SLogo,
    SNav,
    SNavLink,
    SLogout,
    SMobileNav,
    SMenuButton,
    SMenuLabel,
    SArrowIcon,
    SDropdown,
} from "./Header.styled";

// Пункты выпадающего меню в мобильной версии
const MENU_ITEMS = [
    { to: "/expenses", label: "Мои расходы" },
    { to: "/expenses/new", label: "Новый расход" },
    { to: "/analytics", label: "Анализ расходов" },
];

// Подпись кнопки меню в мобильной шапке зависит от текущего экрана
const MOBILE_LABELS = {
    "/expenses": "Мои расходы",
    "/expenses/new": "Новый расход",
    "/analytics": "Анализ расходов",
    "/analytics/period": "Анализ расходов",
};

// minimal — только логотип (страницы входа и регистрации)
export default function Header({ minimal = false }) {
    const { logout } = useAuth();
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const mobileNavRef = useRef(null);

    const mobileLabel = MOBILE_LABELS[location.pathname] || "Мои расходы";

    // Закрываем меню при клике вне его и по Escape
    useEffect(() => {
        if (!open) return;

        function handleMouseDown(event) {
            if (mobileNavRef.current && !mobileNavRef.current.contains(event.target)) {
                setOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === "Escape") setOpen(false);
        }

        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    return (
        <SHeader>
            <SInner className="container" $minimal={minimal}>
                <SLogo $compact={!minimal}>
                    <Logo />
                </SLogo>

                {!minimal && (
                    <>
                        <SNav>
                            <SNavLink to="/expenses" style={{ fontWeight: 600 }}>Мои расходы</SNavLink>
                            <SNavLink to="/analytics">Анализ расходов</SNavLink>
                        </SNav>

                        <SMobileNav ref={mobileNavRef}>
                            <SMenuButton
                                type="button"
                                aria-haspopup="menu"
                                aria-expanded={open}
                                onClick={() => setOpen((value) => !value)}
                            >
                                <SMenuLabel>{mobileLabel}</SMenuLabel>
                                <SArrowIcon src={arrowIcon} alt="" />
                            </SMenuButton>

                            {open && (
                                <SDropdown>
                                    <DropdownMenu
                                        items={MENU_ITEMS}
                                        onSelect={() => setOpen(false)}
                                    />
                                </SDropdown>
                            )}
                        </SMobileNav>

                        <SLogout type="button" onClick={logout}>
                            Выйти
                        </SLogout>
                    </>
                )}
            </SInner>
        </SHeader>
    );
}