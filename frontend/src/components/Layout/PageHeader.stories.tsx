import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import messages from '@/langs/en.json';
import { carFixture, manufacturerFixture } from '@/src/test/fixtures';
import PageHeader from './PageHeader';

const meta = {
  title: 'Components/Layout/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <Story />
      </NextIntlClientProvider>
    ),
  ],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreateAction: Story = {
  args: {
    title: 'Cars',
    createHref: '/cars/create',
  },
};

export const BackAction: Story = {
  args: {
    title: carFixture.model,
  },
};

export const LongTitle: Story = {
  args: {
    title: `${manufacturerFixture.name} ${carFixture.model}`,
  },
};
