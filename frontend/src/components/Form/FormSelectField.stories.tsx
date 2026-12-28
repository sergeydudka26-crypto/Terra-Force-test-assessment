import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormSelectField } from './FormSelectField';
import { useForm, FormProvider } from 'react-hook-form';
import React from 'react';

const meta = {
  title: 'Form/FormSelectField',
  component: FormSelectField,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof FormSelectField>;

export default meta;

const FormWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({ defaultValues: { test: '' } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

export const Default: StoryObj<typeof FormSelectField> = {
  render: (args) => (
    <FormWrapper>
      <FormSelectField {...args} name="test" />
    </FormWrapper>
  ),
  args: {
    label: 'Employee',
    options: [
      { label: 'No employee', value: '' },
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
};
