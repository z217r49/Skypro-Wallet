// Страница «Анализ расходов»: данные из API, период выбирается в календаре.
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Header from "../components/Header/Header";
import PeriodCalendar from "../components/PeriodCalendar/PeriodCalendar";
import ExpensesChart from "../components/ExpensesChart/ExpensesChart";
import Button from "../components/Button/Button";
import { getTransactions, getTransactionsByPeriod } from "../api/transactions";
import { useAuth } from "../hooks/useAuth";
import { CATEGORIES } from "../utils/categories";
import { formatPeriod, formatSum, toApiDate } from "../utils/formatters";
import {
    SPage,
    SMain,
    SContainer,
    STitle,
    SColumns,
    SCard,
    SCardDiagram,
    SCardTitle,
    STotal,
    SPeriod,
    SState,
    SRetry,
    SButtonBar,
} from "./AnalyticsPage.styled";

export default function AnalyticsPage() {
    const { token } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // Период приходит со страницы выбора периода (или пустой — «всё время»)
    const [range, setRange] = useState(
        () => location.state?.period ?? { start: null, end: null },
    );
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    // Без выбранного периода — все расходы, с периодом — POST /transactions/period
    useEffect(() => {
        let active = true;
        const controller = new AbortController();

        const request = range.start
            ? getTransactionsByPeriod({
                token,
                start: toApiDate(range.start),
                end: toApiDate(range.end ?? range.start),
                signal: controller.signal,
            })
            : getTransactions({ token, sortBy: "date", signal: controller.signal });

        request
            .then((list) => {
                if (active) setExpenses(list);
            })
            .catch((requestError) => {
                if (active && requestError.name !== "AbortError") {
                    setExpenses([]);
                    setError(requestError.message);
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
            controller.abort();
        };
    }, [token, range, reloadKey]);

    // Шесть категорий диаграммы: сумма расходов по каждой
    const chartData = useMemo(
        () =>
            CATEGORIES.map((category) => ({
                label: category.name,
                value: expenses.reduce(
                    (sum, item) =>
                        item.category === category.api ? sum + Number(item.sum || 0) : sum,
                    0,
                ),
                color: category.color,
            })),
        [expenses],
    );

    const total = useMemo(
        () => expenses.reduce((sum, item) => sum + Number(item.sum || 0), 0),
        [expenses],
    );

    function handleSelect(start, end) {
        setLoading(true);
        setError("");
        setRange({ start, end });
    }

    function handleRetry() {
        setLoading(true);
        setError("");
        setReloadKey((value) => value + 1);
    }

    // На мобильном период выбирается на отдельном экране
    function handleOpenPeriod() {
        navigate("/analytics/period", { state: { period: range } });
    }

    return (
        <SPage>
            <Header />

            <SMain>
                <SContainer>
                    <STitle>Анализ расходов</STitle>

                    <SColumns>
                        <SCard>
                            <SCardTitle>Период</SCardTitle>
                            <PeriodCalendar
                                start={range.start}
                                end={range.end}
                                onSelect={handleSelect}
                                loading={loading}
                            />
                        </SCard>

                        <SCardDiagram>
                            <STotal>{formatSum(total)}</STotal>
                            <SPeriod>
                                Расходы за <b>{formatPeriod(range.start, range.end)}</b>
                            </SPeriod>

                            {loading ? (
                                <SState>Загрузка расходов…</SState>
                            ) : error ? (
                                <SState $error>
                                    {error}
                                    <SRetry type="button" onClick={handleRetry}>
                                        Повторить
                                    </SRetry>
                                </SState>
                            ) : (
                                <ExpensesChart data={chartData} />
                            )}
                        </SCardDiagram>
                    </SColumns>
                </SContainer>
            </SMain>

            <SButtonBar>
                <Button type="button" onClick={handleOpenPeriod}>
                    Выбрать другой период
                </Button>
            </SButtonBar>
        </SPage>
    );
}