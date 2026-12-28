'use client';

import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import Button from '@/src/components/Buttons/Button';
import IconButton from '@/src/components/IconButtons/IconButton';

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
        <Button variant="create" href={createHref} />
      </Box>
    );
  }

  return (
    <Box className="mb-4 flex items-center gap-2">
      <IconButton variant="back" onClick={() => router.back()} />
      <Typography variant="h5" className="font-semibold">
        {title}
      </Typography>
    </Box>
  );
}

export default PageHeader;
