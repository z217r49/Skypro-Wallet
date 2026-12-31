// Таблица расходов: загрузка, ошибка, пустой список, удаление строки.
import basketIcon from "../../assets/basket-icon.svg";
import { formatDate, formatSum } from "../../utils/formatters";
import { getCategoryName } from "../../utils/categories";
import {
    SHead,
    SRow,
    SDelete,
    SDeleteIcon,
    SEmpty,
    SState,
    SRetry,
    SNotice,
} from "./ExpensesTable.styled";

export default function ExpensesTable({
    items = [],
    loading = false,
    error = "",
    notice = "",
    onRetry,
    onDelete,
    deletingId = null,
    selectedId = null,
    onRowClick,
}) {
    return (
        <div>
            <SHead>
                <span>Описание</span>
                <span>Категория</span>
                <span>Дата</span>
                <span>Сумма</span>
                <span />
            </SHead>

            {notice && <SNotice>{notice}</SNotice>}

            {loading && <SState>Загрузка расходов…</SState>}

            {!loading && error && (
                <SState $error>
                    {error}
                    {onRetry && (
                        <SRetry type="button" onClick={onRetry}>
                            Повторить
                        </SRetry>
                    )}
                </SState>
            )}

            {!loading &&
                !error &&
                items.map((item) => (
                    <SRow
                        key={item._id}
                        $selected={selectedId === item._id}
                        onClick={() => onRowClick?.(item._id)}
                    >
                        <span>{item.description}</span>
                        <span>{getCategoryName(item.category)}</span>
                        <span>{formatDate(item.date)}</span>
                        <span>{formatSum(item.sum)}</span>
                        <SDelete
                            type="button"
                            aria-label="Удалить расход"
                            disabled={deletingId === item._id}
                            onClick={(event) => {
                                event.stopPropagation();
                                onDelete?.(item._id);
                            }}
                        >
                            <SDeleteIcon src={basketIcon} alt="" />
                        </SDelete>
                    </SRow>
                ))}

            {!loading && !error && items.length === 0 && (
                <SEmpty>Расходов пока нет</SEmpty>
            )}
        </div>
    );
}