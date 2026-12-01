// ВРЕМЕННАЯ авторизация для проверки вёрстки (Pixel Perfect Pro).
// При подключении реального API этот файл удаляется целиком.

const AUTH_KEY = "skypro-wallet-auth";

// Тестовые учётные данные
export const TEMP_CREDENTIALS = {
    login: "admin",
    password: "admin",
};

// Выполнен ли вход
export function isAuthorized() {
    return localStorage.getItem(AUTH_KEY) === "true";
}

// Проверка логина и пароля; при успехе запоминаем вход
export function signIn(login, password) {
    const isValid =
        login.trim() === TEMP_CREDENTIALS.login &&
        password === TEMP_CREDENTIALS.password;

    if (isValid) {
        localStorage.setItem(AUTH_KEY, "true");
    }

    return isValid;
}

// Выход: снимаем признак входа
export function signOut() {
    localStorage.removeItem(AUTH_KEY);
}