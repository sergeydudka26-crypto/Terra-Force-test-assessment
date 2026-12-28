import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import messages from '@/langs/en.json';
import IconButton from './IconButton';

const meta = {
  title: 'Components/IconButtons/IconButton',
  component: IconButton,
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
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Edit: Story = {
  args: { variant: 'edit', onClick: () => undefined },
};

export const Delete: Story = {
  args: { variant: 'delete', onClick: () => undefined },
};

export const Back: Story = {
  args: { variant: 'back', onClick: () => undefined },
};

export const LightTheme: Story = {
  args: { variant: 'theme-light', selected: true, onClick: () => undefined },
};

export const DarkTheme: Story = {
  args: { variant: 'theme-dark', onClick: () => undefined },
};

export const SystemTheme: Story = {
  args: { variant: 'theme-system', onClick: () => undefined },
};
