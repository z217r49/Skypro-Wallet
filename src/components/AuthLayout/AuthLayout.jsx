// Общий каркас экранов авторизации
import { SWrapper, SCentered, SCard, STitle, SFooter } from "./AuthLayout.styled";

export default function AuthLayout({ title, children, footer, withHeader = false }) {
    return (
        <SWrapper>
            <SCentered $withHeader={withHeader}>
                <SCard>
                    <STitle>{title}</STitle>
                    {children}
                    {footer && <SFooter>{footer}</SFooter>}
                </SCard>
            </SCentered>
        </SWrapper>
    );
}