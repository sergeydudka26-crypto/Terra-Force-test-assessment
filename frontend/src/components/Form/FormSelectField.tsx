import { MenuItem, TextField, TextFieldProps, FormControl } from '@mui/material';
import { useController, UseControllerProps, FieldValues } from 'react-hook-form';

interface FormSelectFieldProps<T extends FieldValues>
  extends
    Omit<UseControllerProps<T>, 'defaultValue'>,
    Omit<TextFieldProps, 'name' | 'defaultValue'> {
  options: { label: string; value: string | number }[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Required by react-hook-form defaultValue
  defaultValue?: any;
}

export function FormSelectField<T extends FieldValues>(props: FormSelectFieldProps<T>) {
  const { name, control, rules, shouldUnregister, options, defaultValue, ...textFieldProps } =
    props;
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
        select
        size="small"
        fullWidth
        error={!!error}
        helperText={error?.message}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </FormControl>
  );
}
