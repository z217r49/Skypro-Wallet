// Форма регистрации: проверка полей и создание пользователя через API.
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import AuthLayout from "../AuthLayout/AuthLayout";
import Input from "../Input/Input";
import Button from "../Button/Button";
import { useAuth } from "../../hooks/useAuth";
import { SForm, SError, SFooter, SFooterLink } from "./Register.styled";

// Правила проверки полей
const VALIDATORS = {
    name: (value) => value.trim().length >= 2,
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    password: (value) => value.length >= 6,
};

const INITIAL_STATUS = { name: "idle", email: "idle", password: "idle" };

// При вводе: пусто — idle, верный формат — valid, неверный — invalid
function getStatus(field, value) {
    if (!value) return "idle";
    return VALIDATORS[field](value) ? "valid" : "invalid";
}

// При отправке пустое поле тоже считается неверным
function getSubmitStatus(field, value) {
    return VALIDATORS[field](value) ? "valid" : "invalid";
}

export default function Register() {
    const navigate = useNavigate();
    const { register, token } = useAuth();

    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [status, setStatus] = useState(INITIAL_STATUS);
    const [error, setError] = useState("");
    const [invalid, setInvalid] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Уже вошедшего пользователя регистрация не нужна
    if (token) {
        return <Navigate to="/expenses" replace />;
    }

    // Живая проверка формата при вводе
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({ ...prev, [name]: value }));
        setStatus((prev) => ({ ...prev, [name]: getStatus(name, value) }));
        setError("");
        setInvalid(false);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const nextStatus = {
            name: getSubmitStatus("name", form.name),
            email: getSubmitStatus("email", form.email),
            password: getSubmitStatus("password", form.password),
        };

        setStatus(nextStatus);
        setError("");
        setInvalid(false);

        const isValid = Object.values(nextStatus).every((value) => value === "valid");
        if (!isValid) {
            setInvalid(true);
            return;
        }

        setSubmitting(true);

        try {
            // API ждёт login — в проекте это email
            await register({
                name: form.name.trim(),
                login: form.email.trim(),
                password: form.password,
            });
            navigate("/expenses", { replace: true });
        } catch (requestError) {
            // 400 — логин уже занят
            if (requestError.status === 400) {
                setStatus((prev) => ({ ...prev, email: "invalid" }));
            }
            setError(requestError.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        // Заголовок «Регистрация» по макету — на 102px ниже шапки
        <AuthLayout title="Регистрация" withHeader titleOffset={102}>
            <SForm onSubmit={handleSubmit} noValidate>
                <Input
                    type="text"
                    name="name"
                    placeholder="Ева Иванова"
                    autoComplete="name"
                    status={status.name}
                    value={form.name}
                    onChange={handleChange}
                    disabled={submitting}
                />
                <Input
                    type="email"
                    name="email"
                    placeholder="ivanovaeva@mail.ru"
                    autoComplete="username"
                    status={status.email}
                    value={form.email}
                    onChange={handleChange}
                    disabled={submitting}
                />
                <Input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    autoComplete="new-password"
                    status={status.password}
                    value={form.password}
                    onChange={handleChange}
                    disabled={submitting}
                />
                {invalid && (
                    <SError>
                        Упс! Введенные вами данные некорректны.<br />Введите данные корректно и
                        повторите попытку.
                    </SError>
                )}
                {!invalid && error && <SError>{error}</SError>}
                <Button type="submit" disabled={submitting || invalid}>
                    {submitting ? "Создаём аккаунт…" : "Зарегистрироваться"}
                </Button>
            </SForm>
            <SFooter>
                Уже есть аккаунт?
                <SFooterLink to="/login">Войдите здесь</SFooterLink>
            </SFooter>
        </AuthLayout>
    );
}