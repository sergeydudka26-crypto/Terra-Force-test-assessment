import { Table, TableHead, TableBody, TableRow, TableCell, Box } from '@mui/material';
import { useSuspenseQuery } from '@tanstack/react-query';
import { SalesAPI } from '@/src/api/Sales';
import { Sale } from '@/src/types/Sale';

export const LastSales = () => {
  const { data } = useSuspenseQuery({
    queryKey: ['last_sales'],
    queryFn: () => SalesAPI.list({ limit: 5, sort: { sold_at: 'desc' } }),
  });

  return (
    <Box sx={{ border: 1, borderRadius: '6px' }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Employee</TableCell>
            <TableCell>Date</TableCell>
            <TableCell align="right">Price</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.data.map((sale: Sale) => (
            <TableRow key={sale.id}>
              <TableCell>{sale.id}</TableCell>
              <TableCell>{`${sale.employee.first_name} ${sale.employee.last_name}`}</TableCell>
              <TableCell>{new Date(sale.sold_at).toLocaleDateString()}</TableCell>
              <TableCell align="right">{`$${Number(sale.sold_price).toFixed(2)}`}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
