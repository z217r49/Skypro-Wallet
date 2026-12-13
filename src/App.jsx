// Корневой компонент: глобальные стили, провайдер авторизации и маршруты
import { GlobalStyle } from "./globalStyles";
import AuthProvider from "./context/AuthProvider";
import AppRoutes from "./routes/AppRoutes";

function App() {
    return (
        <>
            <GlobalStyle />
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </>
    );
}

export default App;