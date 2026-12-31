// Страница входа: только композиция, вся вёрстка — в компоненте Login
import Login from "../components/Login/Login";
import Header from "../components/Header/Header";

export default function LoginPage() {
    return (
        <>
            <Header minimal />
            <Login />
        </>
    );
}