// Главная страница «Мои расходы»
import Header from "../components/Header/Header";
import ExpensesTable from "../components/ExpensesTable/ExpensesTable";
import NewExpenseForm from "../components/NewExpenseForm/NewExpenseForm";
import {
    SPage,
    SMain,
    STitle,
    SColumns,
    SCard,
    SCardTitle,
} from "./ExpensesPage.styled";

// Данные для вёрстки — позже придут из API
const MOCK_EXPENSES = [
    { id: 1, description: "Патерочка", category: "Еда", date: "03.07.2024", amount: "3 500 ₽" },
    { id: 2, description: "Яндекс Такси", category: "Транспорт", date: "03.07.2024", amount: "730 ₽" },
    { id: 3, description: "Аптека Вита", category: "Другое", date: "03.07.2024", amount: "1 200 ₽" },
    { id: 4, description: "Бургер Кинг", category: "Еда", date: "03.07.2024", amount: "950 ₽" },
    { id: 5, description: "Деливери", category: "Еда", date: "02.07.2024", amount: "1 320 ₽" },
    { id: 6, description: "Кофейня №1", category: "Еда", date: "02.07.2024", amount: "400 ₽" },
    { id: 7, description: "Бильярд", category: "Развлечения", date: "29.06.2024", amount: "600 ₽" },
    { id: 8, description: "Перекресток", category: "Еда", date: "29.06.2024", amount: "2 360 ₽" },
    { id: 9, description: "Лукойл", category: "Транспорт", date: "29.06.2024", amount: "1 000 ₽" },
    { id: 10, description: "Летуаль", category: "Другое", date: "29.06.2024", amount: "4 300 ₽" },
    { id: 11, description: "Яндекс Такси", category: "Транспорт", date: "28.06.2024", amount: "320 ₽" },
    { id: 12, description: "Перекресток", category: "Еда", date: "28.06.2024", amount: "1 360 ₽" },
    { id: 13, description: "Деливери", category: "Еда", date: "28.06.2024", amount: "2 320 ₽" },
    { id: 14, description: "Вкусвилл", category: "Еда", date: "27.06.2024", amount: "1 220 ₽" },
    { id: 15, description: "Кофейня №1", category: "Еда", date: "27.06.2024", amount: "920 ₽" },
    { id: 16, description: "Вкусвилл", category: "Еда", date: "26.06.2024", amount: "840 ₽" },
    { id: 17, description: "Кофейня №1", category: "Еда", date: "26.06.2024", amount: "920 ₽" },
];

export default function ExpensesPage() {
    return (
        <SPage>
            <Header />

            <SMain>
                <div className="container">
                    <STitle>Мои расходы</STitle>
                    <SColumns>
                        <SCard>
                            <SCardTitle>Таблица расходов</SCardTitle>
                            <ExpensesTable items={MOCK_EXPENSES} />
                        </SCard>

                        <SCard>
                            <SCardTitle>Новый расход</SCardTitle>
                            <NewExpenseForm />
                        </SCard>
                    </SColumns>
                </div>
            </SMain>
        </SPage>
    );
}