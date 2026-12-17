import { TextField, TextFieldProps, FormControl, FormHelperText } from "@mui/material";
import { useController, UseControllerProps, FieldValues } from "react-hook-form";

export function FormTextField<T extends FieldValues>(props: UseControllerProps<T> & Omit<TextFieldProps, 'defaultValue'> & { defaultValue?: any }) {
    const { name, control, rules, shouldUnregister, defaultValue, ...textFieldProps } = props;
    const { field, fieldState: { error } } = useController({ name, control, rules, shouldUnregister, defaultValue });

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
                sx={{
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '6px',
                        backgroundColor: '#121417',
                        '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.08)' },
                        '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.16)' },
                        '&.Mui-focused fieldset': { borderColor: '#5E6AD2', borderWidth: '2px' },
                    },
                    '& .MuiInputBase-input': { fontSize: '14px', color: '#F4F5F6' },
                    '& .MuiInputLabel-root': { color: '#8A8F98', fontSize: '14px' },
                }}
            />
        </FormControl>
    );
}
