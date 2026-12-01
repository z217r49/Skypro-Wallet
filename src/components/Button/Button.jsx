// Универсальная кнопка.
import { SButton } from "./Button.styled";

export default function Button({
    variant = "primary",
    type = "button",
    children,
    ...props
}) {
    return (
        <SButton type={type} $variant={variant} {...props}>
            {children}
        </SButton>
    );
}