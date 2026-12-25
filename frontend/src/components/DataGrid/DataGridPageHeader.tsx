'use client';

import { Box, Typography } from '@mui/material';
import CreateButton from '../Buttons/CreateButton';

interface PageHeaderProps {
  title: string;
  href?: string;
}

export default function DataGridPageHeader({ title, href }: PageHeaderProps) {
  return (
    <Box className="mb-4 flex justify-between items-center">
      <Typography variant="h5" className="font-semibold">
        {title}
      </Typography>
      {href && <CreateButton href={href} />}
    </Box>
  );
}
