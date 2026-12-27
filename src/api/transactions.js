// Запросы к API транзакций. Все требуют Bearer-токен.
// GET/POST/DELETE возвращают массив транзакций пользователя.
import { request } from "./client";

// Сервер отдаёт массив; поддержка { transactions } — на случай смены обёртки
function toList(data) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.transactions)) return data.transactions;
    return [];
}

// Свежие расходы — сверху: после POST/DELETE порядок в ответе не гарантирован
export function sortByDateDesc(list) {
    return [...list].sort((left, right) => new Date(right.date) - new Date(left.date));
}

// GET /transactions?sortBy=date&filterBy=food,transport
export async function getTransactions({ token, sortBy, filterBy, signal } = {}) {
    const params = new URLSearchParams();

    if (sortBy) params.set("sortBy", sortBy);
    if (filterBy?.length) params.set("filterBy", filterBy.join(","));

    const query = params.toString();
    const data = await request(`/transactions${query ? `?${query}` : ""}`, {
        token,
        signal,
    });

    return toList(data);
}

// POST /transactions — возвращает обновлённый список всех транзакций
export async function addTransaction({ token, transaction }) {
    const data = await request("/transactions", {
        method: "POST",
        body: transaction,
        token,
    });

    return toList(data);
}

// DELETE /transactions/:id — возвращает обновлённый список всех транзакций
export async function deleteTransaction({ token, id }) {
    const data = await request(`/transactions/${id}`, {
        method: "DELETE",
        token,
    });

    return toList(data);
}

// POST /transactions/period — транзакции за период, даты в формате «М-Д-ГГГГ»
export async function getTransactionsByPeriod({ token, start, end, signal }) {
    const data = await request("/transactions/period", {
        method: "POST",
        body: { start, end },
        token,
        signal,
    });

    return toList(data);
}