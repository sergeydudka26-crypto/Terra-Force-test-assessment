import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { carFixture } from '@/src/test/fixtures';
import Snackbar from './Snackbar';

const meta = {
  title: 'Components/Snackbar',
  component: Snackbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Snackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    toasts: [
      { id: 'success', message: `${carFixture.model} created successfully.`, severity: 'success' },
    ],
    onClose: () => undefined,
  },
};

export const Error: Story = {
  args: {
    toasts: [{ id: 'error', message: 'Unable to save the selected car.', severity: 'error' }],
    onClose: () => undefined,
  },
};

export const Info: Story = {
  args: {
    toasts: [{ id: 'info', message: 'The car inventory is being refreshed.', severity: 'info' }],
    onClose: () => undefined,
  },
};

export const LongText: Story = {
  args: {
    toasts: [
      {
        id: 'long',
        message: `${carFixture.manufacturer.name} ${carFixture.model} could not be saved because the server rejected the submitted vehicle details.`,
        severity: 'error',
      },
    ],
    onClose: () => undefined,
  },
};

export const ManyToasts: Story = {
  args: {
    toasts: [
      { id: '1', message: 'Car inventory updated.', severity: 'success' },
      { id: '2', message: 'Manufacturer data refreshed.', severity: 'info' },
      { id: '3', message: 'Unable to load dealer details.', severity: 'error' },
      { id: '4', message: 'Employee record updated.', severity: 'success' },
      { id: '5', message: 'Sales report is ready.', severity: 'info' },
    ],
    onClose: () => undefined,
  },
};
