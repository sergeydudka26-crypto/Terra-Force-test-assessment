import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import messages from '@/langs/en.json';
import { manufacturerFixture } from '@/src/test/fixtures';
import { ConfirmDialog } from './ConfirmDialog';

const meta = {
  title: 'Components/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <Story />
      </NextIntlClientProvider>
    ),
  ],
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Delete manufacturer?',
    message: `Delete ${manufacturerFixture.name}?`,
    onClose: () => undefined,
    onConfirm: () => undefined,
  },
};

export const Closed: Story = {
  args: {
    open: false,
    title: 'Delete manufacturer?',
    message: `Delete ${manufacturerFixture.name}?`,
    onClose: () => undefined,
    onConfirm: () => undefined,
  },
};

export const LongText: Story = {
  args: {
    open: true,
    title: `Delete ${manufacturerFixture.name} and all related records?`,
    message: `Deleting ${manufacturerFixture.name} will remove its related dealers, vehicles, employees, and sales records. This action cannot be undone.`,
    onClose: () => undefined,
    onConfirm: () => undefined,
  },
};
