import { Box, Button, LinearProgress, Typography } from '@mui/material';

export const PasswordGenerator = ({ onGenerate }: { onGenerate: (password: string) => void }) => {
  const generate = () => {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    onGenerate(password);
  };
  return (
    <Button onClick={generate} size="small">
      Generate
    </Button>
  );
};

export const PasswordStrength = ({ password }: { password: string }) => {
  const strength = password.length > 8 ? 100 : password.length > 4 ? 50 : 0;
  const color: 'success' | 'warning' | 'error' =
    strength === 100 ? 'success' : strength === 50 ? 'warning' : 'error';
  return (
    <Box className="mt-1">
      <LinearProgress variant="determinate" value={strength} color={color} />
      <Typography variant="caption">Strength</Typography>
    </Box>
  );
};
