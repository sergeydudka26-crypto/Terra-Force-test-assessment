'use client';

import { Box, CircularProgress } from '@mui/material';

export const Loading = () => (
  <Box className="flex h-full w-full items-center justify-center">
    <CircularProgress />
  </Box>
);

export default Loading;
