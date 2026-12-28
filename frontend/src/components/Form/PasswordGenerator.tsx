import { Box, Button, LinearProgress, Typography } from '@mui/material';

const PASSWORD_LENGTH = 16;
const PASSWORD_CHARACTERS =
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';

export const PasswordGenerator = ({
  label,
  onGenerate,
}: {
  label: string;
  onGenerate: (password: string) => void;
}) => {
  const generate = () => {
    let password = '';
    const randomValues = new Uint8Array(PASSWORD_LENGTH * 2);
    const maxUnbiasedValue = 256 - (256 % PASSWORD_CHARACTERS.length);

    while (password.length < PASSWORD_LENGTH) {
      crypto.getRandomValues(randomValues);
      for (const value of randomValues) {
        if (value < maxUnbiasedValue) {
          password += PASSWORD_CHARACTERS[value % PASSWORD_CHARACTERS.length];
          if (password.length === PASSWORD_LENGTH) {
            break;
          }
        }
      }
    }

    onGenerate(password);
  };

  return (
    <Button type="button" onClick={generate} size="small">
      {label}
    </Button>
  );
};

export const PasswordStrength = ({ label, password }: { label: string; password: string }) => {
  const strength = password.length > 8 ? 100 : password.length > 4 ? 50 : 0;
  const color: 'success' | 'warning' | 'error' =
    strength === 100 ? 'success' : strength === 50 ? 'warning' : 'error';
  return (
    <Box className="mt-1">
      <LinearProgress variant="determinate" value={strength} color={color} />
      <Typography variant="caption">{label}</Typography>
    </Box>
  );
};
