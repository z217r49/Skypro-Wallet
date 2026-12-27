// Доступ к состоянию авторизации из компонентов.
import { useContext } from "react";

import { AuthContext } from "../context/authContext";

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth должен вызываться внутри AuthProvider");
    }

    return context;
}