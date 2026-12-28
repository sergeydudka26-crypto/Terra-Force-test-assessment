import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { carFixture } from '@/src/test/fixtures';
import Toast from './Toast';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    message: `${carFixture.model} created successfully.`,
    severity: 'success',
    onClose: () => undefined,
  },
};

export const Error: Story = {
  args: {
    message: 'Unable to save the selected car.',
    severity: 'error',
    onClose: () => undefined,
  },
};

export const Info: Story = {
  args: {
    message: 'The car inventory is being refreshed.',
    severity: 'info',
    onClose: () => undefined,
  },
};

export const LongText: Story = {
  args: {
    message: `${carFixture.manufacturer.name} ${carFixture.model} could not be saved because the server rejected the submitted vehicle details.`,
    severity: 'error',
    onClose: () => undefined,
  },
};
