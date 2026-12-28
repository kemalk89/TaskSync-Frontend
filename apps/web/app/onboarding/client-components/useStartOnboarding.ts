import { getAPI } from "@app/api";
import { ToastContext } from "@app/ui-components";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

export const useStartOnboarding = () => {
  const { newToast } = useContext(ToastContext);

  return useMutation({
    mutationFn: (email: string) => {
      return getAPI().onboarding.start(email);
    },
    onSuccess: (response) => {
      if (response.status === "error") {
        if (response.message === "TOO_MANY_CODES_REQUESTED") {
          newToast({
            msg: "You've requested too many codes. Please wait a moment.",
            type: "error",
          });
        } else if (response.message === "USER_ALREADY_EXISTS") {
          newToast({
            msg: "This account is already registered. Please go to login.",
            type: "error",
          });
        } else {
          newToast({
            msg: "Something went wrong in the onboarding process. Please try again later.",
            type: "error",
          });
        }
      }
    },
  });
};
