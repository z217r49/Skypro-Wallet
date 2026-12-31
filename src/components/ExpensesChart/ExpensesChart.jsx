// Столбчатая диаграмма расходов по категориям
import {
    SChart,
    SChartItem,
    SChartValue,
    SChartBar,
    SChartLabel,
} from "./ExpensesChart.styled";

// Высота самого высокого столбца по макету (десктоп)
const MAX_BAR_HEIGHT = 328;

export default function ExpensesChart({ data }) {
    const maxValue = Math.max(...data.map((item) => item.value), 1);

    // Доля высоты столбца от максимального; минимум 4px
    function barRatio(value) {
        return Math.max(value / maxValue, 4 / MAX_BAR_HEIGHT);
    }

    // Сумма в формате «21 990 ₽»
    function formatValue(value) {
        return `${value.toLocaleString("ru-RU")} ₽`;
    }

    return (
        <SChart>
            {data.map((item) => (
                <SChartItem key={item.label}>
                    <SChartValue>{formatValue(item.value)}</SChartValue>
                    <SChartBar
                        style={{
                            "--bar-ratio": barRatio(item.value),
                            backgroundColor: item.color,
                        }}
                    />
                    <SChartLabel title={item.label}>{item.label}</SChartLabel>
                </SChartItem>
            ))}
        </SChart>
    );
}