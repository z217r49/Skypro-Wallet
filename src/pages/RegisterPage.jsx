// Страница регистрации: только композиция, вся вёрстка — в компоненте Register
import Register from "../components/Register/Register";
import Header from "../components/Header/Header";

export default function RegisterPage() {
    return (
        <>
            <Header minimal />
            <Register />
        </>
    );
}