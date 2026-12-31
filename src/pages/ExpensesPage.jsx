// Главная страница «Мои расходы»: данные приходят из API.
import { useEffect, useState } from "react";

import Header from "../components/Header/Header";
import ExpensesTable from "../components/ExpensesTable/ExpensesTable";
import NewExpenseForm from "../components/NewExpenseForm/NewExpenseForm";
import Button from "../components/Button/Button";
import addIcon from "../assets/add-consumption.svg";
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
    SContainer,
    SHeadRow,
    STitle,
    SNewExpenseLink,
    SNewExpenseIcon,
    SColumns,
    SCard,
    SFormCard,
    SCardTitle,
    SDeleteBar,
    SDeleteButtonText,
} from "./ExpensesPage.styled";

export default function ExpensesPage() {
    const { token } = useAuth();

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [deletingId, setDeletingId] = useState(null);
    const [selectedId, setSelectedId] = useState(null);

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
            setSelectedId((current) => (current === id ? null : current));
        } catch (requestError) {
            setNotice(requestError.message);
        } finally {
            setDeletingId(null);
        }
    }

    function handleRetry() {
        setLoading(true);
        setError("");
        setSelectedId(null);
        setReloadKey((value) => value + 1);
    }

    // На мобильных клик по строке выбирает расход для удаления
    function handleRowClick(id) {
        if (!window.matchMedia("(max-width: 375px)").matches) return;

        setSelectedId((current) => (current === id ? null : id));
    }

    return (
        <SPage>
            <Header />

            <SMain>
                <SContainer>
                    <SHeadRow>
                        <STitle>Мои расходы</STitle>

                        <SNewExpenseLink to="/expenses/new">
                            <SNewExpenseIcon src={addIcon} alt="" />
                            Новый расход
                        </SNewExpenseLink>
                    </SHeadRow>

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
                                selectedId={selectedId}
                                onRowClick={handleRowClick}
                            />
                        </SCard>

                        <SFormCard>
                            <SCardTitle>Новый расход</SCardTitle>
                            <NewExpenseForm onAdd={handleAdd} />
                        </SFormCard>
                    </SColumns>
                </SContainer>
            </SMain>

            {selectedId && (
                <SDeleteBar>
                    <Button
                        type="button"
                        disabled={deletingId === selectedId}
                        onClick={() => handleDelete(selectedId)}
                    >
                        <SDeleteButtonText>Удалить расход</SDeleteButtonText>
                    </Button>
                </SDeleteBar>
            )}
        </SPage>
    );
}