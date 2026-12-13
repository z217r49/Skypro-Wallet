// Запросы авторизации и регистрации.
// Ответы API: { user: { _id, login, name, token } }.
import { ApiError, request } from "./client";

// Оставляем в сессии только нужные поля: пароль в приложении не храним
function toSessionUser(user) {
    return {
        id: user._id ?? user.id,
        login: user.login,
        name: user.name,
        token: user.token,
    };
}

// Вход: POST /user/login, 201 при успехе, 400 при неверном логине или пароле
export async function login({ login, password }) {
    const data = await request("/user/login", {
        method: "POST",
        body: { login, password },
    });

    if (!data?.user?.token) {
        throw new ApiError("Сервер не вернул токен авторизации.", 0, data);
    }

    return toSessionUser(data.user);
}

// Регистрация: POST /user, 201 при успехе, 400 если логин уже занят
export async function register({ name, login, password }) {
    const data = await request("/user", {
        method: "POST",
        body: { name, login, password },
    });

    if (!data?.user?.token) {
        throw new ApiError("Сервер не вернул токен авторизации.", 0, data);
    }

    return toSessionUser(data.user);
}