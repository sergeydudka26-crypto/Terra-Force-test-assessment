import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { FormSelectField } from './FormSelectField';
import { useForm, FormProvider } from 'react-hook-form';
import React from 'react';

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({ defaultValues: { test: '' } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('FormSelectField', () => {
  it('renders correctly', () => {
    render(
      <TestWrapper>
        <FormSelectField name="test" label="Test Select" options={[{ label: 'A', value: 'a' }]} />
      </TestWrapper>,
    );
    expect(screen.getByLabelText('Test Select')).toBeInTheDocument();
  });
});
