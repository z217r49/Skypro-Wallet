// Форма входа. ВРЕМЕННО: проверка admin / admin без API.
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import AuthLayout from "../AuthLayout/AuthLayout";
import Input from "../Input/Input";
import Button from "../Button/Button";
import { isAuthorized, signIn } from "../../utils/auth";
import { SForm, SError, SFooter, SFooterLink } from "./Login.styled";

// Начальные состояния полей
const INITIAL_STATUS = { login: "idle", password: "idle" };

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ login: "", password: "" });
    const [status, setStatus] = useState(INITIAL_STATUS);
    const [error, setError] = useState(false);

    if (isAuthorized()) {
        return <Navigate to="/expenses" replace />;
    }

    // Пусто — нейтральное поле (белый фон), заполнено — верные данные
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({ ...prev, [name]: value }));
        setStatus((prev) => ({ ...prev, [name]: value.trim() ? "valid" : "idle" }));
        setError(false);
    }

    // ВРЕМЕННЫЙ вход: admin / admin
    function handleSubmit(event) {
        event.preventDefault();

        if (signIn(form.login, form.password)) {
            navigate("/expenses");
            return;
        }

        // Неверные данные — оба поля красные, предупреждение над кнопкой
        setStatus({ login: "invalid", password: "invalid" });
        setError(true);
    }

    return (
        <AuthLayout title="Вход" withHeader>
            <SForm onSubmit={handleSubmit} noValidate>
                <Input
                    type="text"
                    name="login"
                    placeholder="Эл. почта"
                    autoComplete="username"
                    status={status.login}
                    value={form.login}
                    onChange={handleChange}
                />
                <Input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    autoComplete="current-password"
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
                    Войти
                </Button>
            </SForm>
            <SFooter>
                Нужно зарегистрироваться?
                <SFooterLink to="/register">Регистрируйтесь здесь</SFooterLink>
            </SFooter>
        </AuthLayout>
    );
}