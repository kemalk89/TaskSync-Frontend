"use client";

import { createContext } from "react";

export type ToastMessage = {
  id?: string;
  /**
   * Only used when no `translationKey` is provided.
   */
  msg?: string;
  /**
   * Translation key for the toast message. It is resolved when the toast is
   * rendered, so the toast is always displayed in the currently active
   * language.
   */
  translationKey?: string;
  translationParams?: Record<string, string | number>;
  type: "error" | "success";
  duration?: number;
};

type ToastContextType = {
  toastMessages: ToastMessage[];
  newToast: (msg: ToastMessage) => void;
  removeToast: (msg: ToastMessage) => void;
};

export const ToastContext = createContext<ToastContextType>({
  toastMessages: [],
  newToast: () => {
    throw new Error("No implementation provided");
  },
  removeToast: () => {
    throw new Error("No implementation provided");
  },
});
