// Базовый клиент API: один адрес, один формат запросов и разбор ошибок.
// Документация: https://wedev-api.sky.pro/api (Пользователи, Транзакции).

// Адрес API. При необходимости переопределяется через VITE_API_URL.
export const API_URL = import.meta.env?.VITE_API_URL || "https://wedev-api.sky.pro/api";

// Ошибка запроса: status = 0 — сеть недоступна, иначе HTTP-код ответа
export class ApiError extends Error {
    constructor(message, status = 0, data = null) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

// Понятное сообщение, если сервер не прислал своё
function fallbackMessage(status) {
    if (status === 400) return "Проверьте введённые данные и попробуйте ещё раз.";
    if (status === 401) return "Сессия истекла. Войдите снова.";
    if (status === 403) return "Недостаточно прав для этого действия.";
    if (status === 404) return "Запрошенные данные не найдены.";
    if (status >= 500) return "На сервере произошла ошибка. Попробуйте позже.";
    return "Не удалось выполнить запрос. Попробуйте ещё раз.";
}

// Достаём текст ошибки из ответа API: { error }, { message }, { errors }
function messageFromData(data) {
    if (typeof data === "string") {
        const text = data.trim();
        // HTML-страницу ошибки пользователю показывать нельзя
        return text && !text.startsWith("<") ? text : "";
    }

    if (data && typeof data === "object") {
        const value = data.error || data.message || data.errors;

        if (typeof value === "string" && value.trim()) {
            return value.trim();
        }

        if (Array.isArray(value) && value.length) {
            return value.map((item) => item.message || item).join(" ");
        }
    }

    return "";
}

// Пустой ответ — null, JSON разбираем, остальное отдаём строкой
async function parseBody(response) {
    const text = await response.text();
    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

export async function request(path, { method = "GET", body, token, signal } = {}) {
    let response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers: {
                // Skypro API принимает JSON, отправленный как text/plain
                ...(body !== undefined ? { "Content-Type": "text/plain;charset=UTF-8" } : {}),
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal,
        });
    } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new ApiError("Нет связи с сервером. Проверьте подключение к интернету.");
    }

    const data = await parseBody(response);

    if (!response.ok) {
        // Просроченный или поддельный токен — сессия больше не действует
        if (response.status === 401 && token) {
            window.dispatchEvent(new Event("auth:unauthorized"));
        }

        throw new ApiError(
            messageFromData(data) || fallbackMessage(response.status),
            response.status,
            data,
        );
    }

    return data;
}