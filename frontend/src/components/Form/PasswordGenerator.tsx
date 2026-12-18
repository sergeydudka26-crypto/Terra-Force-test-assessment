import { Box, Button, TextField, LinearProgress, Typography } from '@mui/material';
import { useState } from 'react';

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
  const color = strength === 100 ? 'success' : strength === 50 ? 'warning' : 'error';
  return (
    <Box sx={{ mt: 1 }}>
      <LinearProgress variant="determinate" value={strength} color={color as any} />
      <Typography variant="caption">Strength</Typography>
    </Box>
  );
};
