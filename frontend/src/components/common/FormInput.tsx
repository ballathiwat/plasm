// frontend/src/components/common/FormInput.tsx
//
// Reusable form input — text, password (toggle), number, textarea
// CSS: src/assets/styles/components/form-input.css
//
// Usage:
//   <FormInput label="ชื่อผู้ใช้" value={v} onChange={setV} />
//   <FormInput label="รหัสผ่าน" type="password" value={v} onChange={setV} />
//   <FormInput label="หมายเหตุ" type="textarea" value={v} onChange={setV} />
//   <FormInput label="Unit" value={v} onChange={setV} mono icon={<Search size={14} />} />

import {
  useState,
  useCallback,
  useId,
  type ReactNode,
  type CSSProperties,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { Eye, EyeOff } from "lucide-react";
import "../../assets/styles/components/form-input.css";

/* ----------------------------------------------------------
   Types
---------------------------------------------------------- */
export type InputSize = "sm" | "md" | "lg";

type SharedProps = {
  /** Field label */
  label?: string;
  /** Mark as required (shows * after label, sets aria-required) */
  required?: boolean;
  /** Left icon */
  icon?: ReactNode;
  /** Right icon (not available on password — toggle takes priority) */
  iconRight?: ReactNode;
  /** Error message — shows red border + message */
  error?: string;
  /** Helper text (shown below input when no error) */
  helper?: string;
  /** Size preset */
  size?: InputSize;
  /** Monospace font */
  mono?: boolean;
  /** Container className */
  className?: string;
  /** Container style */
  style?: CSSProperties;
  /** Read-only mode (disables input) */
  readOnly?: boolean;
};

// ── Input (text, password, number, email, search, tel, url) ──
type InputFieldProps = SharedProps &
  Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "size" | "type" | "style" | "className" | "onChange" | "value"
  > & {
    type?: "text" | "password" | "number" | "email" | "search" | "tel" | "url";
    value: string | number;
    onChange: (value: string) => void;
  };

// ── Textarea ──
type TextareaFieldProps = SharedProps &
  Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "style" | "className" | "onChange" | "value"
  > & {
    type: "textarea";
    value: string;
    onChange: (value: string) => void;
    /** Number of visible rows */
    rows?: number;
  };

export type FormInputProps = InputFieldProps | TextareaFieldProps;

/* ----------------------------------------------------------
   Component
---------------------------------------------------------- */
export default function FormInput(props: FormInputProps) {
  const {
    label,
    required = false,
    icon,
    iconRight,
    error,
    helper,
    size = "md",
    mono = false,
    className = "",
    style,
    type = "text",
    value,
    onChange,
    readOnly,
    ...rest
  } = props;

  // Password toggle
  const [showPwd, setShowPwd] = useState(false);
  const isPassword = type === "password";
  const isTextarea = type === "textarea";
  const autoId = useId();
  const fieldId = (rest as { id?: string }).id ?? autoId;
  const msgId = `${fieldId}-msg`;
  const describedBy = error || helper ? msgId : undefined;

  // Check if disabled (from rest props)
  const isDisabled = !!(rest as { disabled?: boolean }).disabled;

  const togglePwd = useCallback(() => setShowPwd((s) => !s), []);

  // Build field class
  const fieldCls = [
    "plasm-input__field",
    isTextarea && "plasm-input__field--textarea",
    size !== "md" && `plasm-input__field--${size}`,
    mono && "plasm-input__field--mono",
    icon && "plasm-input__field--icon-left",
    isPassword
      ? "plasm-input__field--password"
      : (iconRight ? "plasm-input__field--icon-right" : null),
  ]
    .filter(Boolean)
    .join(" ");

  const wrapperCls = ["plasm-input", error && "plasm-input--error", className]
    .filter(Boolean)
    .join(" ");

  // Label class
  const labelCls = [
    "plasm-input__label",
    required && "plasm-input__label--required",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperCls} style={style}>
      {label && <label className={labelCls} htmlFor={fieldId}>{label}</label>}

      <div className="plasm-input__wrap">
        {/* Left icon */}
        {icon && (
          <span className="plasm-input__icon plasm-input__icon--left">
            {icon}
          </span>
        )}

        {/* Field */}
        {isTextarea ? (
          <textarea
            className={fieldCls}
            id={fieldId}
            aria-invalid={!!error}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            rows={(rest as TextareaFieldProps).rows ?? 3}
            {...(rest as Omit<
              TextareaHTMLAttributes<HTMLTextAreaElement>,
              "style" | "className"
            >)}
            readOnly={readOnly}
            style={
              readOnly
                ? {
                    background: "var(--surface-raised, #F4F4F5)",
                    cursor: "default",
                  }
                : undefined
            }
          />
        ) : (
          <input
            className={fieldCls}
            id={fieldId}
            aria-invalid={!!error}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            type={isPassword ? (showPwd ? "text" : "password") : type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            {...(rest as Omit<
              InputHTMLAttributes<HTMLInputElement>,
              "size" | "type" | "style" | "className"
            >)}
            readOnly={readOnly}
            style={
              readOnly
                ? {
                    background: "var(--surface-raised, #F4F4F5)",
                    cursor: "default",
                  }
                : undefined
            }
          />
        )}

        {/* Password toggle */}
        {isPassword && (
          <button
            type="button"
            className="plasm-input__icon-btn"
            onClick={togglePwd}
            aria-label={showPwd ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            aria-pressed={showPwd}
            aria-controls={fieldId}
            title={showPwd ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            disabled={isDisabled}
          >
            {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}

        {/* Right icon (non-password) */}
        {!isPassword && iconRight && (
          <span className="plasm-input__icon plasm-input__icon--right">
            {iconRight}
          </span>
        )}
      </div>

      {/* Error / Helper */}
      {error && <p id={msgId} className="plasm-input__error" role="alert">{error}</p>}
      {!error && helper && <p id={msgId} className="plasm-input__helper">{helper}</p>}
    </div>
  );
}