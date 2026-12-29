// Маршруты приложения. /expenses, /expenses/new, /analytics и /analytics/period закрыты проверкой входа.
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ExpensesPage from "../pages/ExpensesPage";
import NewExpensePage from "../pages/NewExpensePage";
import AnalyticsPage from "../pages/AnalyticsPage";
import PeriodPage from "../pages/PeriodPage";
import NotFoundPage from "../pages/NotFoundPage";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";

export default function AppRoutes() {
    return (
        <Routes>
            {/* Корень ведёт на вход */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Закрытые экраны — только после входа */}
            <Route
                path="/expenses"
                element={
                    <ProtectedRoute>
                        <ExpensesPage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/expenses/new"
                element={
                    <ProtectedRoute>
                        <NewExpensePage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/analytics"
                element={
                    <ProtectedRoute>
                        <AnalyticsPage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/analytics/period"
                element={
                    <ProtectedRoute>
                        <PeriodPage />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}