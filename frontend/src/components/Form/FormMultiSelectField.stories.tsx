import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormMultiSelectField } from './FormMultiSelectField';
import { useForm, FormProvider } from 'react-hook-form';
import React from 'react';

const meta = {
  title: 'Form/FormMultiSelectField',
  component: FormMultiSelectField,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof FormMultiSelectField>;

export default meta;

const FormWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({ defaultValues: { test: [] } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

export const Default: StoryObj<typeof FormMultiSelectField> = {
  render: (args) => (
    <FormWrapper>
      <FormMultiSelectField {...args} name="test" />
    </FormWrapper>
  ),
  args: {
    label: 'Test MultiSelect',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
};
