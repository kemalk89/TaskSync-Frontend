import { getAPI } from "@app/api";
import { ToastContext } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useVerifyOnboardingCode = () => {
  const { newToast } = useContext(ToastContext);

  return useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) => {
      return getAPI().onboarding.verify(email, code);
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        if (response.message === "INVALID_CODE") {
          newToast({
            msg: "The code is invalid or has expired. Please try again or request a new one.",
            type: "error",
          });
        } else if (response.message === "EMAIL_VERIFICATION_CODE_INVALID") {
          newToast({
            msg: "The code is invalid or has expired. Please try again or request a new one.",
            type: "error",
          });
        } else {
          newToast({
            msg: "Something went wrong while verifying your code. Please try again later.",
            type: "error",
          });
        }
      }
    },
  });
};
