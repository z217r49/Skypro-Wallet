// Форма добавления расхода: проверка полей и отправка в API.
import { useState } from "react";

import Input from "../Input/Input";
import Button from "../Button/Button";
import { CATEGORIES as CATEGORY_META } from "../../utils/categories";
import { parseDateInput, toApiDate } from "../../utils/formatters";
import {
    SForm,
    SField,
    SLabel,
    SAsterisk,
    SChips,
    SChip,
    SChipIcon,
    SError,
    SSubmitBar,
} from "./NewExpenseForm.styled";

// SVG подключаем как текст (?raw) — вставляем инлайново, чтобы цвет наследовался от чипа
import foodIcon from "../../assets/food-icon.svg?raw";
import transportIcon from "../../assets/transport-icon.svg?raw";
import homeIcon from "../../assets/housing-icon.svg?raw";
import entertainmentIcon from "../../assets/entertainments-icon.svg?raw";
import educationIcon from "../../assets/education-icon.svg?raw";
import otherIcon from "../../assets/other-icon.svg?raw";

// Иконки категорий: разметка и её размер из макета
const ICONS = {
    food: { icon: foodIcon, width: 14, height: 14 },
    transport: { icon: transportIcon, width: 14, height: 14 },
    housing: { icon: homeIcon, width: 13, height: 13 },
    joy: { icon: entertainmentIcon, width: 16, height: 11 },
    education: { icon: educationIcon, width: 13, height: 11 },
    others: { icon: otherIcon, width: 17, height: 11 },
};

// Категории: ключ API, подпись, цвет и иконка
const CATEGORIES = CATEGORY_META.map((category) => ({
    ...category,
    ...ICONS[category.api],
}));

const INITIAL_STATUS = { description: "idle", date: "idle", amount: "idle" };

// Состояние поля при вводе: пусто — нейтральное, иначе — valid/invalid
function getStatus(name, value) {
    if (!value.trim()) return "idle";
    if (name === "description") return value.trim().length >= 4 ? "valid" : "invalid";
    if (name === "amount") return Number(value) > 0 ? "valid" : "invalid";
    if (name === "date") return parseDateInput(value) ? "valid" : "idle";
    return "idle";
}

export default function NewExpenseForm({ onAdd, mobile = false }) {
    const [form, setForm] = useState({ description: "", date: "", amount: "" });
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState(INITIAL_STATUS);
    const [categoryInvalid, setCategoryInvalid] = useState(false);
    const [invalid, setInvalid] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Универсальный обработчик изменения любого поля
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({ ...prev, [name]: value }));
        setStatus((prev) => ({ ...prev, [name]: getStatus(name, value) }));
        setInvalid(false);
        setError("");
    }

    // Выбор категории
    function handleCategorySelect(api) {
        setCategory(api);
        setCategoryInvalid(false);
        setInvalid(false);
        setError("");
    }

    // Отправка формы
    async function handleSubmit(event) {
        event.preventDefault();
        if (submitting) return;

        const nextStatus = {
            description: form.description.trim().length >= 4 ? "valid" : "invalid",
            date: parseDateInput(form.date) ? "valid" : "invalid",
            amount: Number(form.amount) > 0 ? "valid" : "invalid",
        };

        setStatus(nextStatus);

        const hasErrors =
            !category ||
            nextStatus.description === "invalid" ||
            nextStatus.date === "invalid" ||
            nextStatus.amount === "invalid";

        if (hasErrors) {
            if (mobile) {
                // На мобильном ошибки показываем звёздочками у полей и серой кнопкой
                setInvalid(true);
                setCategoryInvalid(!category);
                setError("");
            } else {
                if (!category) {
                    setError("Выберите категорию расхода.");
                } else if (nextStatus.description === "invalid") {
                    setError("Описание должно быть длиной не меньше 4 символов.");
                } else if (nextStatus.date === "invalid") {
                    setError("Укажите дату в формате ДД.ММ.ГГГГ.");
                } else {
                    setError("Сумма должна быть больше нуля.");
                }
            }
            return;
        }

        const date = parseDateInput(form.date);
        setSubmitting(true);
        setInvalid(false);
        setCategoryInvalid(false);
        setError("");

        try {
            await onAdd({
                description: form.description.trim(),
                sum: Number(form.amount),
                category,
                date: toApiDate(date),
            });

            // Успешно — очищаем форму, таблица обновится списком из ответа
            setForm({ description: "", date: "", amount: "" });
            setCategory("");
            setStatus(INITIAL_STATUS);
        } catch (requestError) {
            setError(
                requestError.status === 400
                    ? "Не удалось сохранить расход. Проверьте описание, категорию, дату и сумму."
                    : requestError.message,
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <SForm onSubmit={handleSubmit} noValidate>
            <SField>
                <SLabel htmlFor="expense-description">
                    Описание
                    {mobile && status.description === "invalid" && (
                        <SAsterisk aria-hidden="true">*</SAsterisk>
                    )}
                </SLabel>
                <Input
                    style={{ borderRadius: "6px" }}
                    id="expense-description"
                    name="description"
                    type="text"
                    placeholder="Введите описание"
                    status={status.description}
                    showAsterisk={!mobile}
                    value={form.description}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </SField>

            <SField>
                <SLabel as="span">
                    Категория
                    {mobile && categoryInvalid && (
                        <SAsterisk aria-hidden="true">*</SAsterisk>
                    )}
                </SLabel>
                <SChips>
                    {CATEGORIES.map((item) => (
                        <SChip
                            key={item.api}
                            type="button"
                            $active={category === item.api}
                            disabled={submitting}
                            onClick={() => handleCategorySelect(item.api)}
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
                <SLabel htmlFor="expense-date">
                    Дата
                    {mobile && status.date === "invalid" && (
                        <SAsterisk aria-hidden="true">*</SAsterisk>
                    )}
                </SLabel>
                <Input
                    style={{ borderRadius: "6px" }}
                    id="expense-date"
                    name="date"
                    type="text"
                    inputMode="numeric"
                    placeholder="Введите дату"
                    status={status.date}
                    showAsterisk={!mobile}
                    value={form.date}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </SField>

            <SField>
                <SLabel htmlFor="expense-amount">
                    Сумма
                    {mobile && status.amount === "invalid" && (
                        <SAsterisk aria-hidden="true">*</SAsterisk>
                    )}
                </SLabel>
                <Input
                    style={{ borderRadius: "6px" }}
                    id="expense-amount"
                    name="amount"
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="Введите сумму"
                    status={status.amount}
                    showAsterisk={!mobile}
                    value={form.amount}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </SField>

            {error && <SError>{error}</SError>}

            <SSubmitBar>
                <Button type="submit" disabled={submitting || (mobile && invalid)}>
                    {submitting ? "Добавляем…" : "Добавить новый расход"}
                </Button>
            </SSubmitBar>
        </SForm>
    );
}