"use client";

import { FormikProps } from "formik";
import { ReactNode, Ref, useRef, useState } from "react";
import {
  Button,
  ButtonProps,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "react-bootstrap";
import { useTranslation } from "../i18n";

type Props<T> = {
  title: string;
  buttonLabel?: string;
  buttonProps?: ButtonProps;
  buttonDisabled?: boolean;
  renderButton?: () => ReactNode;
  open?: boolean;
  onCloseDialog: () => void;
  onOpenDialog?: () => void;
  children: (data: {
    setIsSubmitting: (value: boolean) => void;
    formRef: Ref<FormikProps<T>>;
  }) => ReactNode;
  modalSize?: "sm" | "lg" | "xl";
};

/**
 * A generic modal component that includes a button to open the modal.
 * This component is designed to work with a Formik form passed as its child.
 *
 * @template T The type of form values handled by the Formik form.
 */
export const NewFormModal = <T,>({
  title,
  buttonLabel,
  buttonProps = {},
  buttonDisabled,
  open,
  onOpenDialog,
  onCloseDialog,
  children,
  renderButton,
  modalSize = "xl",
}: Props<T>) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<FormikProps<T>>(null);
  const { t } = useTranslation();

  return (
    <>
      {typeof renderButton === "function" ? (
        renderButton()
      ) : (
        <div className="d-flex justify-content-end">
          <Button
            {...buttonProps}
            onClick={onOpenDialog}
            disabled={buttonDisabled}
          >
            {buttonLabel}
          </Button>
        </div>
      )}

      <Modal
        size={modalSize}
        fullscreen="lg-down"
        show={open}
        onHide={onCloseDialog}
      >
        <ModalHeader closeButton>
          <ModalTitle>{title}</ModalTitle>
        </ModalHeader>
        <ModalBody>{children({ setIsSubmitting, formRef })}</ModalBody>
        <ModalFooter>
          <Button variant="outline-secondary" onClick={onCloseDialog}>
            {t("common.cancel")}
          </Button>
          <Button
            variant="primary"
            disabled={isSubmitting}
            onClick={() => {
              formRef.current?.submitForm();
            }}
          >
            {t("common.save")}
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};
