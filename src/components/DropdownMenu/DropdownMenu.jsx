// Выпадающее меню навигации: список ссылок-кнопок с активным пунктом
import { useLocation } from "react-router-dom";

import { SMenu, SItem, SText } from "./DropdownMenu.styled";

// Активный пункт определяем по пути и якорю: «Новый расход» ведёт на /expenses/new,
// «Анализ расходов» остаётся активным и на экране выбора периода
function isItemActive(item, location) {
    if (item.to === "/expenses") {
        return location.pathname === "/expenses" && !location.hash;
    }

    if (item.to === "/analytics") {
        return (
            location.pathname === "/analytics" ||
            location.pathname === "/analytics/period"
        );
    }

    return `${location.pathname}${location.hash}` === item.to;
}

export default function DropdownMenu({ items = [], onSelect }) {
    const location = useLocation();

    return (
        <SMenu role="menu">
            {items.map((item) => {
                const active = isItemActive(item, location);

                return (
                    <SItem
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        $active={active}
                        onClick={() => onSelect?.(item)}
                    >
                        <SText $active={active}>{item.label}</SText>
                    </SItem>
                );
            })}
        </SMenu>
    );
}