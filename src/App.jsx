// Корневой компонент: глобальные стили + маршруты приложения
import { GlobalStyle } from "./globalStyles";
import AppRoutes from "./routes/AppRoutes";

function App() {
    return (
        <>
            <GlobalStyle />
            <AppRoutes />
        </>
    );
}

export default App;