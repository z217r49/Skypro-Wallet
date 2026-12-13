// Провайдер авторизации: хранит сессию, выполняет вход/регистрацию и выход,
// сбрасывает её по 401 от API.
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { login as loginRequest, register as registerRequest } from "../api/auth";
import { clearSession, getStoredUser, getToken, saveSession } from "../utils/auth";
import { AuthContext } from "./authContext";

export default function AuthProvider({ children }) {
    const navigate = useNavigate();
    const [token, setToken] = useState(() => getToken());
    const [user, setUser] = useState(() => getStoredUser());

    const applySession = useCallback((nextUser) => {
        saveSession(nextUser);
        setToken(nextUser.token);
        setUser(nextUser);
    }, []);

    // Вход: API вернул пользователя с токеном
    const login = useCallback(
        async (credentials) => {
            const nextUser = await loginRequest(credentials);
            applySession(nextUser);
            return nextUser;
        },
        [applySession],
    );

    // Регистрация: сервер сразу возвращает токен, поэтому входим без повторного запроса
    const register = useCallback(
        async (data) => {
            const nextUser = await registerRequest(data);
            applySession(nextUser);
            return nextUser;
        },
        [applySession],
    );

    const logout = useCallback(() => {
        clearSession();
        setToken(null);
        setUser(null);
        navigate("/login", { replace: true });
    }, [navigate]);

    // Любой запрос с просроченным токеном сообщает об этом событием
    useEffect(() => {
        function handleUnauthorized() {
            clearSession();
            setToken(null);
            setUser(null);
            navigate("/login", { replace: true });
        }

        window.addEventListener("auth:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
    }, [navigate]);

    const value = useMemo(
        () => ({
            token,
            user,
            login,
            register,
            logout,
            isAuthorized: Boolean(token),
        }),
        [token, user, login, register, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}