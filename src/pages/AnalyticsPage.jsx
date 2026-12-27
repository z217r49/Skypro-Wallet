// Страница «Анализ расходов»: данные из API, период выбирается в календаре.
import { useEffect, useMemo, useState } from "react";

import Header from "../components/Header/Header";
import PeriodCalendar from "../components/PeriodCalendar/PeriodCalendar";
import ExpensesChart from "../components/ExpensesChart/ExpensesChart";
import { getTransactions, getTransactionsByPeriod } from "../api/transactions";
import { useAuth } from "../hooks/useAuth";
import { CATEGORIES } from "../utils/categories";
import { formatPeriod, formatSum, toApiDate } from "../utils/formatters";
import {
    SPage,
    SMain,
    STitle,
    SColumns,
    SCard,
    SCardDiagram,
    SCardTitle,
    STotal,
    SPeriod,
    SState,
    SRetry,
} from "./AnalyticsPage.styled";

export default function AnalyticsPage() {
    const { token } = useAuth();

    const [range, setRange] = useState({ start: null, end: null });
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

    return (
        <SPage>
            <Header />

            <SMain>
                <div className="container">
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
                </div>
            </SMain>
        </SPage>
    );
}