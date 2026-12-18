'use client';

import { Container, Grid, Typography } from '@mui/material';
import { Statistics } from '@/src/components/Dashboard/Statistics';
import { LastSales } from '@/src/components/Dashboard/LastSales';
import { Loading } from '@/src/components/Loading/Loading';
import { Suspense } from 'react';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Suspense fallback={<Loading />}>
            <Statistics />
          </Suspense>
        </Grid>
        <Grid item xs={12} md={6}>
          <Suspense fallback={<Loading />}>
            <LastSales />
          </Suspense>
        </Grid>
      </Grid>
    </Container>
  );
}
