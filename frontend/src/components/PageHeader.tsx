'use client';

import { Box, Button, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';
import CreateButton from './Buttons/CreateButton';

interface PageHeaderProps {
  title: string;
  createHref?: string;
}

export function PageHeader({ title, createHref }: PageHeaderProps) {
  const router = useRouter();

  if (createHref) {
    return (
      <Box className="mb-4 flex justify-between items-center">
        <Typography variant="h5" className="font-semibold">
          {title}
        </Typography>
        <CreateButton href={createHref} />
      </Box>
    );
  }

  return (
    <Box className="mb-4 flex items-center gap-2">
      <Button onClick={() => router.back()} className="text-fg-muted">
        <ArrowBackIcon />
      </Button>
      <Typography variant="h5" className="font-semibold">
        {title}
      </Typography>
    </Box>
  );
}

export default PageHeader;
