// Форма регистрации. ВРЕМЕННО: без API, только проверка формата полей.
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../AuthLayout/AuthLayout";
import Input from "../Input/Input";
import Button from "../Button/Button";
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
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [status, setStatus] = useState(INITIAL_STATUS);
    const [error, setError] = useState(false);

    // Живая проверка формата при вводе
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({ ...prev, [name]: value }));
        setStatus((prev) => ({ ...prev, [name]: getStatus(name, value) }));
        setError(false);
    }

    // Проверка всех полей при отправке
    function handleSubmit(event) {
        event.preventDefault();

        const nextStatus = {
            name: getSubmitStatus("name", form.name),
            email: getSubmitStatus("email", form.email),
            password: getSubmitStatus("password", form.password),
        };

        setStatus(nextStatus);

        const isValid = Object.values(nextStatus).every((value) => value === "valid");
        if (isValid) {
            // API пока нет — переход на вход
            navigate("/login");
            return;
        }

        setError(true);
    }

    return (
        <AuthLayout styled= {{ paddingTop: '102px' }} title="Регистрация" withHeader>
            <SForm onSubmit={handleSubmit} noValidate>
                <Input
                    type="text"
                    name="name"
                    placeholder="Ева Иванова"
                    autoComplete="name"
                    status={status.name}
                    value={form.name}
                    onChange={handleChange}
                />
                <Input
                    type="email"
                    name="email"
                    placeholder="ivanovaeva@mail.ru"
                    autoComplete="username"
                    status={status.email}
                    value={form.email}
                    onChange={handleChange}
                />
                <Input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    autoComplete="new-password"
                    status={status.password}
                    value={form.password}
                    onChange={handleChange}
                />
                {error && (
                    <SError>
                        Упс! Введенные вами данные некорректны.<br />Введите данные корректно и
                        повторите попытку.
                    </SError>
                )}
                <Button type="submit" disabled={error}>
                    Зарегистрироваться
                </Button>
            </SForm>
            <SFooter>
                Уже есть аккаунт?
                <SFooterLink to="/login">Войдите здесь</SFooterLink>
            </SFooter>
        </AuthLayout>
    );
}