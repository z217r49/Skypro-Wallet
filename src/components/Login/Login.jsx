// Форма входа: авторизация через API.
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import AuthLayout from "../AuthLayout/AuthLayout";
import Input from "../Input/Input";
import Button from "../Button/Button";
import { useAuth } from "../../hooks/useAuth";
import { SForm, SError, SFooter, SFooterLink } from "./Login.styled";

// Начальные состояния полей
const INITIAL_STATUS = { login: "idle", password: "idle" };

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, token } = useAuth();

    const [form, setForm] = useState({ login: "", password: "" });
    const [status, setStatus] = useState(INITIAL_STATUS);
    const [error, setError] = useState("");
    const [invalid, setInvalid] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Куда вернуть пользователя после входа
    const from = location.state?.from;
    const redirectTo = from && from !== "/login" ? from : "/expenses";

    if (token) {
        return <Navigate to={redirectTo} replace />;
    }

    // Пусто — нейтральное поле (белый фон), заполнено — верные данные
    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({ ...prev, [name]: value }));
        setStatus((prev) => ({ ...prev, [name]: value.trim() ? "valid" : "idle" }));
        setError("");
        setInvalid(false);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        // Пустые поля — некорректный ввод: показываем предупреждение из макета
        if (!form.login.trim() || !form.password) {
            setStatus({
                login: form.login.trim() ? "valid" : "invalid",
                password: form.password ? "valid" : "invalid",
            });
            setError("");
            setInvalid(true);
            return;
        }

        setSubmitting(true);
        setError("");
        setInvalid(false);

        try {
            await login({ login: form.login.trim(), password: form.password });
            navigate(redirectTo, { replace: true });
        } catch (requestError) {
            // 400 — неверный логин или пароль
            if (requestError.status === 400) {
                setStatus({ login: "invalid", password: "invalid" });
                setInvalid(true);
            } else {
                setError(requestError.message);
            }
        } finally {
            setSubmitting(false);
        }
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
                    disabled={submitting}
                />
                <Input
                    type="password"
                    name="password"
                    placeholder="Пароль"
                    autoComplete="current-password"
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
                    {submitting ? "Входим…" : "Войти"}
                </Button>
            </SForm>
            <SFooter>
                Нужно зарегистрироваться?
                <SFooterLink to="/register">Регистрируйтесь здесь</SFooterLink>
            </SFooter>
        </AuthLayout>
    );
}