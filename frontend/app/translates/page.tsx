'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { Typography, Container, Paper } from '@mui/material';
import { DataGrid } from '@/src/components/DataGrid/DataGrid';
import { Translates, Translate } from '@/src/api/Translates';
import { useSnackbar } from '@/src/providers/SnackbarProvider';

export default function TranslatesPage() {
  const t = useTranslations('frontend');
  const { showSnackbar } = useSnackbar();
  const [rows, setRows] = useState<Translate[]>([]);
  const [rowCount, setRowCount] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({});
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await Translates.list({ page, limit, filters, sort });
      setRows(response.data);
      setRowCount(response.total);
    } catch {
      showSnackbar(t('error.load_failed'), 'error');
    } finally {
      setLoading(false);
    }
  }, [page, limit, filters, sort, t, showSnackbar]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
  }, [loadData]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 50 },
    { field: 'alias', headerName: 'Alias', width: 200 },
    { field: 'service', headerName: 'Service', width: 100 },
    { field: 'english', headerName: 'English', width: 150 },
    { field: 'ukrainian', headerName: 'Ukrainian', width: 150 },
    { field: 'spain', headerName: 'Spanish', width: 150 },
    { field: 'french', headerName: 'French', width: 150 },
    { field: 'german', headerName: 'German', width: 150 },
  ];

  return (
    <Container maxWidth="lg" className="mt-4">
      <Typography variant="h4" gutterBottom>
        Translations
      </Typography>
      <Paper className="p-2">
        <DataGrid
          rows={rows}
          rowCount={rowCount}
          columns={columns}
          filters={filters}
          sort={sort}
          page={page}
          limit={limit}
          onFilterChange={setFilters}
          onSortChange={setSort}
          onPaginationChange={(p, l) => {
            setPage(p);
            setLimit(l);
          }}
          loading={loading}
          getRowId={(row) => row.id}
        />
      </Paper>
    </Container>
  );
}
