// Форма добавления расхода.
import { useState } from "react";

import Input from "../Input/Input";
import Button from "../Button/Button";
import { SForm, SField, SLabel, SChips, SChip, SChipIcon } from "./NewExpenseForm.styled";

// SVG подключаем как текст (?raw) — вставляем инлайново, чтобы цвет наследовался от чипа
import foodIcon from "../../assets/food-icon.svg?raw";
import transportIcon from "../../assets/transport-icon.svg?raw";
import homeIcon from "../../assets/housing-icon.svg?raw";
import entertainmentIcon from "../../assets/entertainments-icon.svg?raw";
import educationIcon from "../../assets/education-icon.svg?raw";
import otherIcon from "../../assets/other-icon.svg?raw";

// Категории: разметка иконки + её размер из макета
const CATEGORIES = [
    { name: "Еда", icon: foodIcon, width: 14, height: 14 },
    { name: "Транспорт", icon: transportIcon, width: 14, height: 14 },
    { name: "Жильё", icon: homeIcon, width: 13, height: 13 },
    { name: "Развлечения", icon: entertainmentIcon, width: 16, height: 11 },
    { name: "Образование", icon: educationIcon, width: 13, height: 11 },
    { name: "Другое", icon: otherIcon, width: 17, height: 11 },
];

export default function NewExpenseForm() {
    const [form, setForm] = useState({ description: "", date: "", amount: "" });
    const [category, setCategory] = useState("");

    // Универсальный обработчик изменения любого поля
    function handleChange(event) {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    // Отправка формы
    function handleSubmit(event) {
        event.preventDefault();
    }

    return (
        <SForm onSubmit={handleSubmit}>
            <SField>
                <SLabel htmlFor="expense-description">Описание</SLabel>
                <Input
                    style={{ borderRadius: '6px' }}
                    id="expense-description"
                    name="description"
                    type="text"
                    placeholder="Введите описание"
                    status="idle"
                    value={form.description}
                    onChange={handleChange}
                />
            </SField>

            <SField>
                <SLabel as="span">Категория</SLabel>
                <SChips>
                    {CATEGORIES.map((item) => (
                        <SChip
                            key={item.name}
                            type="button"
                            $active={category === item.name}
                            onClick={() => setCategory(item.name)}
                        >
                            <SChipIcon
                                $width={item.width}
                                $height={item.height}
                                aria-hidden="true"
                                dangerouslySetInnerHTML={{ __html: item.icon }}
                            />
                            <span>{item.name}</span>
                        </SChip>
                    ))}
                </SChips>
            </SField>

            <SField>
                <SLabel htmlFor="expense-date">Дата</SLabel>
                <Input
                    style={{ borderRadius: '6px' }}
                    id="expense-date"
                    name="date"
                    type="text"
                    placeholder="Введите дату"
                    status="idle"
                    value={form.date}
                    onChange={handleChange}
                />
            </SField>

            <SField>
                <SLabel htmlFor="expense-amount">Сумма</SLabel>
                <Input
                    style={{ borderRadius: '6px' }}
                    id="expense-amount"
                    name="amount"
                    type="number"
                    placeholder="Введите сумму"
                    status="idle"
                    value={form.amount}
                    onChange={handleChange}
                />
            </SField>

            <Button style={{ marginBottom: '28px' }} type="submit">Добавить новый расход</Button>
        </SForm>
    );
}