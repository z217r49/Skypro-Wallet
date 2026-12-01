// ВРЕМЕННО: пропускает дальше только после входа admin/admin.
// При подключении API заменить проверкой токена/сессии.
import { Navigate } from "react-router-dom";

import { isAuthorized } from "../../utils/auth";

export default function ProtectedRoute({ children }) {
    if (!isAuthorized()) {
        return <Navigate to="/login" replace />;
    }

    return children;
}