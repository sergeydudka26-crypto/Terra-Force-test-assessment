import { Meta, StoryObj } from '@storybook/react';
import { FormTextField } from './FormTextField';
import { useForm, FormProvider } from 'react-hook-form';
import React from 'react';

const meta = {
  title: 'Form/FormTextField',
  component: FormTextField,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof FormTextField>;

export default meta;

const FormWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({ defaultValues: { test: '' } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

export const Default: StoryObj<typeof FormTextField> = {
  render: (args) => (
    <FormWrapper>
      <FormTextField {...args} name="test" />
    </FormWrapper>
  ),
  args: {
    label: 'Test Field',
    placeholder: 'Enter text...',
  },
};
