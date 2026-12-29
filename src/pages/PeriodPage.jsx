// Мобильный экран выбора периода для «Анализа расходов».
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Header from "../components/Header/Header";
import PeriodCalendar from "../components/PeriodCalendar/PeriodCalendar";
import Button from "../components/Button/Button";
import iconArrow from "../assets/vuesax_bold_arrow-left.svg";
import {
    SPage,
    SMain,
    SContent,
    SBreadcrumb,
    SBreadcrumbIcon,
    STitle,
    SButtonBar,
} from "./PeriodPage.styled";

export default function PeriodPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const [range, setRange] = useState(
        () => location.state?.period ?? { start: null, end: null },
    );

    function handleSelect(start, end) {
        setRange({ start, end });
    }

    function handleApply() {
        navigate("/analytics", { state: { period: range } });
    }

    return (
        <SPage>
            <Header />

            <SMain>
                <SContent>
                    <SBreadcrumb to="/analytics">
                        <SBreadcrumbIcon aria-hidden="true">
                            <img src={iconArrow} alt="" />
                        </SBreadcrumbIcon>
                        Анализ расходов
                    </SBreadcrumb>

                    <STitle>Выбор периода</STitle>

                    <PeriodCalendar
                        start={range.start}
                        end={range.end}
                        onSelect={handleSelect}
                    />
                </SContent>
            </SMain>

            <SButtonBar>
                <Button type="button" onClick={handleApply}>
                    Выбрать период
                </Button>
            </SButtonBar>
        </SPage>
    );
}