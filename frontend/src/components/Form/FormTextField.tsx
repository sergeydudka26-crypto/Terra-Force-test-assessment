import { TextField, TextFieldProps, FormControl } from '@mui/material';
import { useController, UseControllerProps, FieldValues } from 'react-hook-form';

export function FormTextField<T extends FieldValues>(
  props: UseControllerProps<T> & Omit<TextFieldProps, 'defaultValue'> & { defaultValue?: unknown },
) {
  const { name, control, rules, shouldUnregister, defaultValue, ...textFieldProps } = props;
  const {
    field,
    fieldState: { error },
  } = useController({ name, control, rules, shouldUnregister, defaultValue });

  return (
    <FormControl fullWidth margin="normal" error={!!error}>
      <TextField
        {...field}
        value={field.value ?? ''}
        {...textFieldProps}
        size="small"
        fullWidth
        error={!!error}
        helperText={error?.message}
      />
    </FormControl>
  );
}
