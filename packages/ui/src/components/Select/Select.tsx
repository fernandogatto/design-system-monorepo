import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon, CheckIcon } from "@ds/icons";
import "./Select.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Rótulo exibido acima do campo. */
  label?: string;
  /** Opções disponíveis. */
  options: SelectOption[];
  /** Valor selecionado (controlado). */
  value?: string;
  /** Chamado com o novo valor ao selecionar uma opção. */
  onChange?: (value: string) => void;
  /** Texto exibido quando nada está selecionado. */
  placeholder?: string;
  disabled?: boolean;
  /** id do elemento, usado para acessibilidade. */
  id?: string;
}

export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Selecione...",
  disabled = false,
  id,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listboxId = `${triggerId}-listbox`;

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function selectOption(option: SelectOption) {
    if (option.disabled) return;
    onChange?.(option.value);
    setOpen(false);
  }

  return (
    <div className="ds-select-field" ref={rootRef}>
      {label && (
        <label className="ds-input-field__label" htmlFor={triggerId}>
          {label}
        </label>
      )}
      <button
        type="button"
        id={triggerId}
        className={["ds-select-trigger", disabled ? "ds-select-trigger--disabled" : ""]
          .filter(Boolean)
          .join(" ")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={selected ? "" : "ds-select-trigger__placeholder"}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDownIcon size={16} />
      </button>

      {open && (
        <ul className="ds-select-listbox" role="listbox" id={listboxId} aria-labelledby={triggerId}>
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled || undefined}
                className={[
                  "ds-select-option",
                  isSelected ? "ds-select-option--selected" : "",
                  option.disabled ? "ds-select-option--disabled" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => selectOption(option)}
              >
                <span>{option.label}</span>
                {isSelected && <CheckIcon size={16} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
