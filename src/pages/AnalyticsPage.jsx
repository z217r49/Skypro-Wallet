// Страница «Анализ расходов»: выбор периода и диаграмма по категориям
import Header from "../components/Header/Header";
import PeriodCalendar from "../components/PeriodCalendar/PeriodCalendar";
import ExpensesChart from "../components/ExpensesChart/ExpensesChart";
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
} from "./AnalyticsPage.styled";

// Данные диаграммы — позже придут из API
const MOCK_CHART = [
    { label: "Еда", value: 21990, color: "#d9b6ff" },
    { label: "Транспорт", value: 11046, color: "#ffb53d" },
    { label: "Жильё", value: 0, color: "#6ee4fe" },
    { label: "Развлечения", value: 13050, color: "#b0aeff" },
    { label: "Образование", value: 0, color: "#bcec30" },
    { label: "Другое", value: 19106, color: "#ffb9b8" },
];

export default function AnalyticsPage() {
    return (
        <SPage>
            <Header />

            <SMain>
                <div className="container">
                    <STitle>Анализ расходов</STitle>

                    <SColumns>
                        <SCard>
                            <SCardTitle>Период</SCardTitle>
                            <PeriodCalendar />
                        </SCard>

                        <SCardDiagram>
                            <STotal>65 192 ₽</STotal>
                            <SPeriod>Расходы за <b>29 июля 2024&nbsp;—&nbsp;4 августа 2024</b>
                            </SPeriod>
                            <ExpensesChart data={MOCK_CHART} />
                        </SCardDiagram>
                    </SColumns>
                </div>
            </SMain>
        </SPage>
    );
}