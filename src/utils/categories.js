// Категории расходов: значения API, подписи и цвета диаграммы.
// API принимает и возвращает ключи food, transport, housing, joy, education, others.
export const CATEGORIES = [
    { api: "food", name: "Еда", color: "#D9B6FF" },
    { api: "transport", name: "Транспорт", color: "#FFB53D" },
    { api: "housing", name: "Жильё", color: "#6EE4FE" },
    { api: "joy", name: "Развлечения", color: "#B0AEFF" },
    { api: "education", name: "Образование", color: "#BCEC30" },
    { api: "others", name: "Другое", color: "#FFB9B8" },
];

const CATEGORY_NAMES = Object.fromEntries(
    CATEGORIES.map((category) => [category.api, category.name]),
);

// Подпись категории по ключу API; незнакомую категорию показываем как «Другое»
export function getCategoryName(api) {
    return CATEGORY_NAMES[api] || "Другое";
}