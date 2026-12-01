// Столбчатая диаграмма расходов по категориям
import {
    SChart,
    SChartItem,
    SChartValue,
    SChartBar,
    SChartLabel,
} from "./ExpensesChart.styled";

// Высота самого высокого столбца по макету
const MAX_BAR_HEIGHT = 328;

export default function ExpensesChart({ data }) {
    const maxValue = Math.max(...data.map((item) => item.value), 1);

    // Высота столбца пропорциональна сумме, минимум 4px
    function barHeight(value) {
        return `${Math.max((value / maxValue) * MAX_BAR_HEIGHT, 4)}px`;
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
                            height: barHeight(item.value),
                            backgroundColor: item.color,
                        }}
                    />
                    <SChartLabel>{item.label}</SChartLabel>
                </SChartItem>
            ))}
        </SChart>
    );
}