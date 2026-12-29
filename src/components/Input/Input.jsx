// Поле ввода.
import { SInputWrap, SInput, SMirror, SMirrorText, SAsterisk } from "./Input.styled";

export default function Input({
    status,
    invalid = false,
    type,
    placeholder,
    value = "",
    showAsterisk = true,
    ...props
}) {
    const state = status ?? (invalid ? "invalid" : undefined);

    // Текст, который виден в поле: значение (для пароля — точки) или плейсхолдер
    const visibleText = value
        ? type === "password"
            ? "•".repeat(value.length)
            : value
        : placeholder ?? "";

    return (
        <SInputWrap>
            <SInput
                type={type}
                placeholder={placeholder}
                value={value}
                $state={state}
                {...props}
            />
            {state === "invalid" && showAsterisk && (
                <SMirror aria-hidden="true">
                    <SMirrorText>{visibleText}</SMirrorText>
                    <SAsterisk>*</SAsterisk>
                </SMirror>
            )}
        </SInputWrap>
    );
}