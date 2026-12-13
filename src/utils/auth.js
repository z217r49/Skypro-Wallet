// Хранение сессии: Bearer-токен и краткие данные пользователя в localStorage.
// Пароль не сохраняется.
const TOKEN_KEY = "skypro-wallet-token";
const USER_KEY = "skypro-wallet-user";

export function getToken() {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

export function getStoredUser() {
    try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

// Сохраняем токен и данные пользователя после входа или регистрации
export function saveSession(user) {
    if (!user?.token) return;

    try {
        localStorage.setItem(TOKEN_KEY, user.token);
        localStorage.setItem(
            USER_KEY,
            JSON.stringify({
                id: user.id ?? user._id,
                login: user.login,
                name: user.name,
            }),
        );
    } catch {
        // localStorage может быть недоступен — сессия проживёт до перезагрузки
    }
}

export function clearSession() {
    try {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    } catch {
        // хранилища нет — чистить нечего
    }
}

export function isAuthorized() {
    return Boolean(getToken());
}