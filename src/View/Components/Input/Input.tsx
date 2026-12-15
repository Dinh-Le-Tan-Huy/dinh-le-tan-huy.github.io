import { useState, useRef, useEffect, type ChangeEvent, type CSSProperties } from 'react';
import { InputStyle } from './InputStyle';
import { t } from '../../DesignSystem/token';

interface Inputprops {
  title?: string;
  placeholder?: string;
  style?: CSSProperties;
  maxLength?: number;
  statusCountText?: boolean;
  multiline?: boolean;
  rows?: number;
  wrapperStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  value?: string;
  onChangeText?: (value: string) => void;
  showError?: boolean;
  type?: React.HTMLInputTypeAttribute;
  errorMessage?: string;
}

const Input = ({
  title,
  titleStyle,
  placeholder,
  style,
  maxLength = 200,
  statusCountText,
  multiline = false,
  wrapperStyle,
  value: externalValue,
  onChangeText,
  showError,
  type = "text",
  errorMessage,
}: Inputprops) => {
  const [internalText, setInternalText] = useState<string>(externalValue ?? "");
  const countText = externalValue !== undefined ? externalValue : internalText;
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [countText]);

  const formatNumber = (n: number) => n.toLocaleString('en-US');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= maxLength) {
      setInternalText(value);
      onChangeText?.(value);
    }
  };

  const isLimit = countText.length === maxLength;
  const hasError = showError || !!errorMessage;
  const borderColor = isLimit || hasError
    ? t.danger
    : isFocused
      ? t.accent
      : t.rule;

  const focusRing = isFocused
    ? hasError
      ? `0 0 0 3px ${t.dangerLight}`
      : `0 0 0 3px ${t.accentLight}`
    : 'none';

  return (
    <div style={{ ...InputStyle.wrapper, ...wrapperStyle }}>
      {title && (
        <label
          htmlFor={title}
          style={{
            ...InputStyle.label,
            ...titleStyle,
          }}
        >
          {title}
        </label>
      )}

      {multiline ? (
        <textarea
          ref={textareaRef}
          id={title}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          value={countText}
          rows={3}
          style={{
            ...InputStyle.input(borderColor),
            resize: "none",
            overflow: "hidden",
            minHeight: "96px",
            boxShadow: focusRing,
            ...style,
          }}
        />
      ) : (
        <input
          ref={inputRef}
          id={title}
          type={type}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          value={countText}
          style={{
            ...InputStyle.input(borderColor),
            boxShadow: focusRing,
            ...style,
          }}
        />
      )}
      {hasError && errorMessage && (
        <span style={InputStyle.errorText}>
          {errorMessage}
        </span>
      )}
      {statusCountText && maxLength && (
        <div style={InputStyle.statusStyle(isLimit)}>
          {formatNumber(countText.length)}/{formatNumber(maxLength)}
        </div>
      )}
    </div>
  );
};

export default Input;
