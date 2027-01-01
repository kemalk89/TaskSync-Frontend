import { FormikProps } from "formik";
import { FormGroup, FormLabel, FormControl } from "react-bootstrap";

type Props<T> = {
  fieldLabel: string;
  fieldName: keyof T & string;
  formikProps: FormikProps<T>;
  autoFocus?: boolean;
  required?: boolean;
};

/**
 * Represents a text field form control to avoid boiletplate.
 */
export const FormControlTextField = <T,>({
  fieldLabel,
  fieldName,
  formikProps,
  autoFocus,
  required,
}: Props<T>) => {
  const value = formikProps.values[fieldName] as string | number | undefined;

  const error = formikProps.touched[fieldName]
    ? formikProps.errors[fieldName]
    : undefined;

  return (
    <FormGroup className="mb-3">
      <FormLabel htmlFor={fieldName}>
        {fieldLabel}{" "}
        {required && <span className="required-field-asterisk">*</span>}
      </FormLabel>
      <FormControl
        id={fieldName}
        name={fieldName}
        isInvalid={
          formikProps.touched[fieldName] && !!formikProps.errors[fieldName]
        }
        value={value}
        onChange={formikProps.handleChange}
        onBlur={formikProps.handleBlur}
        autoFocus={autoFocus}
      />
      <FormControl.Feedback type="invalid">
        {typeof error === "string" ? error : null}
      </FormControl.Feedback>
    </FormGroup>
  );
};
