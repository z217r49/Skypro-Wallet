// Таблица расходов
import basketIcon from "../../assets/basket-icon.svg";
import { SHead, SRow, SDelete, SDeleteIcon, SEmpty } from "./ExpensesTable.styled";

export default function ExpensesTable({ items }) {
    return (
        <div>
            <SHead>
                <span>Описание</span>
                <span>Категория</span>
                <span>Дата</span>
                <span>Сумма</span>
                <span />
            </SHead>

            {items.map((item) => (
                <SRow key={item.id}>
                    <span>{item.description}</span>
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                    <span>{item.amount}</span>
                    <SDelete type="button" aria-label="Удалить расход">
                        <SDeleteIcon src={basketIcon} alt="" />
                    </SDelete>
                </SRow>
            ))}

            {items.length === 0 && <SEmpty>Расходов пока нет</SEmpty>}
        </div>
    );
}