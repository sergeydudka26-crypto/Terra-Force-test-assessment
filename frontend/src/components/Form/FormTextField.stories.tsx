import { useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';
import { Paper, ThemeProvider } from '@mui/material';
import { useForm, FormProvider } from 'react-hook-form';
import messages from '@/langs/en.json';
import { ThemeContext } from '@/src/providers/Providers';
import { getTheme } from '@/src/theme';
import ThemeSwitcher from '@/src/components/Navbar/ThemeSwitcher';
import { FormTextField } from './FormTextField';
import type { ReactNode } from 'react';

const meta = {
  title: 'Form/FormTextField',
  component: FormTextField,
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
} satisfies Meta<typeof FormTextField>;

export default meta;
type Story = StoryObj<typeof meta>;

const FormWrapper = ({ children }: { children: ReactNode }) => {
  const methods = useForm({ defaultValues: { test: '' } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

export const Default: Story = {
  render: (args) => (
    <FormWrapper>
      <FormTextField {...args} name="test" />
    </FormWrapper>
  ),
  args: {
    name: 'test',
    label: 'Test Field',
    placeholder: 'Enter text...',
  },
};

type PreviewValues = {
  email: string;
  password: string;
  hire_date: string;
};

function ThemedFormTextFields() {
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('dark');
  const theme = useMemo(() => getTheme(mode === 'system' ? 'light' : mode), [mode]);
  const { control } = useForm<PreviewValues>({
    defaultValues: {
      email: 'lukas@example.com',
      password: 'sample-password',
      hire_date: '2019-03-15',
    },
  });

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <Paper variant="outlined" className="max-w-xl rounded-lg p-4">
          <ThemeSwitcher />
          <FormTextField
            name="email"
            control={control}
            label="Email"
            type="email"
            autoComplete="email"
          />
          <FormTextField
            name="password"
            control={control}
            label="Password"
            type="password"
            autoComplete="current-password"
          />
          <FormTextField
            name="hire_date"
            control={control}
            label="Hire date"
            type="date"
            InputLabelProps={{ shrink: true }}
          />
        </Paper>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export const ThemedFields: Story = {
  args: { name: 'test' },
  render: () => <ThemedFormTextFields />,
};
