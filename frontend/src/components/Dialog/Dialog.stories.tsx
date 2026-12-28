import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { carFixture } from '@/src/test/fixtures';
import Dialog from './Dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: true,
    onClose: () => undefined,
    children: (
      <>
        <DialogTitle>Car details</DialogTitle>
        <DialogContent>
          <DialogContentText>{carFixture.model}</DialogContentText>
        </DialogContent>
      </>
    ),
  },
};

export const LongText: Story = {
  args: {
    open: true,
    onClose: () => undefined,
    children: (
      <>
        <DialogTitle>{carFixture.model} details</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {`${carFixture.manufacturer.name} ${carFixture.model} is a ${carFixture.year} ${carFixture.color} ${carFixture.body_type} with VIN ${carFixture.vin}.`}
          </DialogContentText>
        </DialogContent>
      </>
    ),
  },
};
