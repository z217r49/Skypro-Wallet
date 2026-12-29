// Мобильный экран добавления расхода.
import { useNavigate } from "react-router-dom";

import Header from "../components/Header/Header";
import NewExpenseForm from "../components/NewExpenseForm/NewExpenseForm";
import logoUrl from "../assets/logo.svg";
import { addTransaction } from "../api/transactions";
import { useAuth } from "../hooks/useAuth";
import {
    SPage,
    SMain,
    SContent,
    SBreadcrumb,
    SBreadcrumbIcon,
    STitle,
} from "./NewExpensePage.styled";

export default function NewExpensePage() {
    const navigate = useNavigate();
    const { token } = useAuth();

    async function handleAdd(transaction) {
        await addTransaction({ token, transaction });
        navigate("/expenses", { replace: true });
    }

    return (
        <SPage>
            <Header />

            <SMain>
                <SContent>
                    <SBreadcrumb to="/expenses">
                        <SBreadcrumbIcon aria-hidden="true">
                            <img src={logoUrl} alt="" />
                        </SBreadcrumbIcon>
                        Мои расходы
                    </SBreadcrumb>

                    <STitle>Новый расход</STitle>

                    <NewExpenseForm onAdd={handleAdd} mobile />
                </SContent>
            </SMain>
        </SPage>
    );
}