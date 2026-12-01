// Логотип Skypro.Wallet: SVG из assets, ведёт на «Мои расходы»
import { Link } from "react-router-dom";
import logoUrl from "../../assets/logo.svg";
import { SLogoLink, SLogoImg } from "./Logo.styled";

export default function Logo() {
    return (
        <SLogoLink to="/expenses" aria-label="Skypro.Wallet — на главную">
            <SLogoImg src={logoUrl} alt="Skypro.Wallet" />
        </SLogoLink>
    );
}