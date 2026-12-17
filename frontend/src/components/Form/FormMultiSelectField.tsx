import {
    MenuItem,
    TextFieldProps,
    FormControl,
    InputLabel,
    Select,
    OutlinedInput,
} from "@mui/material";
import {
    useController,
    UseControllerProps,
    FieldValues,
} from "react-hook-form";

interface FormMultiSelectFieldProps<T extends FieldValues>
    extends
        Omit<UseControllerProps<T>, "defaultValue">,
        Omit<TextFieldProps, "name" | "defaultValue"> {
    options: { label: string; value: string | number }[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Required by react-hook-form defaultValue
    defaultValue?: any;
}

export function FormMultiSelectField<T extends FieldValues>(
    props: FormMultiSelectFieldProps<T>,
) {
    const {
        name,
        control,
        rules,
        shouldUnregister,
        options,
        defaultValue,
        ...textFieldProps
    } = props;
    const {
        field,
        fieldState: { error },
    } = useController({ name, control, rules, shouldUnregister, defaultValue });

    return (
        <FormControl fullWidth margin="normal" error={!!error}>
            <InputLabel
                id={`${name}-label`}
                sx={{ color: "#8A8F98", fontSize: "14px" }}
            >
                {textFieldProps.label}
            </InputLabel>
            <Select
                {...field}
                labelId={`${name}-label`}
                multiple
                value={field.value ?? []}
                input={<OutlinedInput label={textFieldProps.label} />}
                size="small"
                fullWidth
                error={!!error}
                sx={{
                    "& .MuiOutlinedInput-root": {
                        borderRadius: "6px",
                        backgroundColor: "#121417",
                        "& fieldset": {
                            borderColor: "rgba(255, 255, 255, 0.08)",
                        },
                        "&:hover fieldset": {
                            borderColor: "rgba(255, 255, 255, 0.16)",
                        },
                        "&.Mui-focused fieldset": {
                            borderColor: "#5E6AD2",
                            borderWidth: "2px",
                        },
                    },
                    "& .MuiInputBase-input": {
                        fontSize: "14px",
                        color: "#F4F5F6",
                    },
                }}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
