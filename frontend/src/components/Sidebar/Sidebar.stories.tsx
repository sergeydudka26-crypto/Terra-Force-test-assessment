import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import { http, HttpResponse } from 'msw';
import messages from '@/langs/en.json';
import { userFixture } from '@/src/test/fixtures';
import { AuthProvider } from '@/src/providers/AuthProvider';
import Sidebar from './Sidebar';

const baseUrl = 'http://127.0.0.1:8000/api/v1';
const authHandlers = [
  http.get(`${baseUrl}/auth/me`, () => HttpResponse.json({ data: userFixture })),
];

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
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
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Authenticated: Story = {
  parameters: { msw: { handlers: authHandlers } },
  render: () => {
    localStorage.setItem('token', 'story-token');
    localStorage.setItem('user', JSON.stringify(userFixture));
    return (
      <AuthProvider>
        <Sidebar />
      </AuthProvider>
    );
  },
};

export const Anonymous: Story = {
  parameters: { msw: { handlers: [] } },
  render: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return (
      <AuthProvider>
        <Sidebar />
      </AuthProvider>
    );
  },
};
