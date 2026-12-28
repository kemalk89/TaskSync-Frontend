"use client";

import { ClipboardEvent, KeyboardEvent, useRef } from "react";

import styles from "./styles.module.css";

const CODE_LENGTH = 6;

export type SixDigitCodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export const SixDigitCodeInput = ({
  value,
  onChange,
  disabled = false,
}: SixDigitCodeInputProps) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from(
    { length: CODE_LENGTH },
    (_, index) => value[index] ?? "",
  );

  const updateDigits = (nextDigits: string[]) => {
    onChange(nextDigits.join(""));
  };

  const setDigit = (index: number, digit: string) => {
    const nextDigits = [...digits];
    nextDigits[index] = digit;
    updateDigits(nextDigits);
  };

  const enterDigits = (index: number, inputValue: string) => {
    // Keep the code contiguous when someone focuses a later empty input.
    if (index > value.length) {
      inputRefs.current[value.length]?.focus();
      return;
    }

    const enteredDigits = inputValue
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH - index);

    if (!enteredDigits) {
      setDigit(index, "");
      return;
    }

    const nextDigits = [...digits];
    enteredDigits.split("").forEach((digit, offset) => {
      nextDigits[index + offset] = digit;
    });
    updateDigits(nextDigits);

    const nextInputIndex = Math.min(
      index + enteredDigits.length,
      CODE_LENGTH - 1,
    );
    inputRefs.current[nextInputIndex]?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace") {
      event.preventDefault();

      if (digits[index]) {
        setDigit(index, "");
      } else if (index > 0) {
        setDigit(index - 1, "");
        inputRefs.current[index - 1]?.focus();
      }
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < CODE_LENGTH - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (
    event: ClipboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    event.preventDefault();
    enterDigits(index, event.clipboardData.getData("text"));
  };

  return (
    <div
      className="d-flex justify-content-center mt-4"
      role="group"
      aria-label="6-digit verification code"
    >
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(input) => {
            inputRefs.current[index] = input;
          }}
          className={styles.codeInput}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          aria-label={`Verification code digit ${index + 1}`}
          value={digit}
          disabled={disabled}
          onChange={(event) => enterDigits(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          onPaste={(event) => handlePaste(event, index)}
          onFocus={(event) => event.target.select()}
        />
      ))}
    </div>
  );
};
