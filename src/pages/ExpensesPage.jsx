// Главная страница «Мои расходы»: данные приходят из API.
import { useEffect, useState } from "react";

import Header from "../components/Header/Header";
import ExpensesTable from "../components/ExpensesTable/ExpensesTable";
import NewExpenseForm from "../components/NewExpenseForm/NewExpenseForm";
import {
    addTransaction,
    deleteTransaction,
    getTransactions,
    sortByDateDesc,
} from "../api/transactions";
import { useAuth } from "../hooks/useAuth";
import {
    SPage,
    SMain,
    STitle,
    SColumns,
    SCard,
    SCardTitle,
} from "./ExpensesPage.styled";

export default function ExpensesPage() {
    const { token } = useAuth();

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [deletingId, setDeletingId] = useState(null);

    // Загружаем расходы при входе и по кнопке «Повторить»
    useEffect(() => {
        let active = true;
        const controller = new AbortController();

        getTransactions({ token, sortBy: "date", signal: controller.signal })
            .then((list) => {
                if (active) setExpenses(sortByDateDesc(list));
            })
            .catch((requestError) => {
                if (active && requestError.name !== "AbortError") {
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
    }, [token, reloadKey]);

    // POST /transactions возвращает обновлённый список — сразу показываем его
    async function handleAdd(transaction) {
        const updated = await addTransaction({ token, transaction });
        setExpenses(sortByDateDesc(updated));
        setError("");
        setLoading(false);
        setNotice("");
    }

    async function handleDelete(id) {
        setDeletingId(id);
        setNotice("");

        try {
            const updated = await deleteTransaction({ token, id });
            setExpenses(sortByDateDesc(updated));
            setError("");
            setLoading(false);
        } catch (requestError) {
            setNotice(requestError.message);
        } finally {
            setDeletingId(null);
        }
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
                    <STitle>Мои расходы</STitle>
                    <SColumns>
                        <SCard>
                            <SCardTitle>Таблица расходов</SCardTitle>
                            <ExpensesTable
                                items={expenses}
                                loading={loading}
                                error={error}
                                notice={notice}
                                onRetry={handleRetry}
                                onDelete={handleDelete}
                                deletingId={deletingId}
                            />
                        </SCard>

                        <SCard>
                            <SCardTitle>Новый расход</SCardTitle>
                            <NewExpenseForm onAdd={handleAdd} />
                        </SCard>
                    </SColumns>
                </div>
            </SMain>
        </SPage>
    );
}