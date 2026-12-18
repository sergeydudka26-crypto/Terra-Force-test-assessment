import { Box, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import { useSuspenseQuery } from '@tanstack/react-query';
import { CarsAPI } from '@/src/api/Cars';
import { ManufacturersAPI } from '@/src/api/Manufacturers';
import { DealersAPI } from '@/src/api/Dealers';
import { EmployeesAPI } from '@/src/api/Employees';

export const Statistics = () => {
  const { data: cars } = useSuspenseQuery({
    queryKey: ['cars_total'],
    queryFn: () => CarsAPI.list({ limit: 1 }),
  });
  const { data: manufacturers } = useSuspenseQuery({
    queryKey: ['manufacturers_total'],
    queryFn: () => ManufacturersAPI.list({ limit: 1 }),
  });
  const { data: dealers } = useSuspenseQuery({
    queryKey: ['dealers_total'],
    queryFn: () => DealersAPI.list({ limit: 1 }),
  });
  const { data: employees } = useSuspenseQuery({
    queryKey: ['employees_total'],
    queryFn: () => EmployeesAPI.list({ limit: 1 }),
  });

  const items = [
    { label: 'Total Cars', value: cars?.total ?? 0 },
    { label: 'Total Manufacturers', value: manufacturers?.total ?? 0 },
    { label: 'Total Dealers', value: dealers?.total ?? 0 },
    { label: 'Total Employees', value: employees?.total ?? 0 },
  ];

  return (
    <Box sx={{ border: 1, borderRadius: '6px' }}>
      <Table sx={{ border: 0, borderRadius: '6px' }}>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.label} sx={{ '& td': { border: 0 } }}>
              <TableCell align="left" valign="bottom">
                <Typography>{item.label}</Typography>
              </TableCell>
              <TableCell align="right" valign="bottom">
                <Typography variant="h4">{item.value}</Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
