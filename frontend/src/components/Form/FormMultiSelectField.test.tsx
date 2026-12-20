import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { FormMultiSelectField } from './FormMultiSelectField';
import { useForm, FormProvider } from 'react-hook-form';
import React from 'react';

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({ defaultValues: { test: [] } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('FormMultiSelectField', () => {
  it('renders correctly', () => {
    render(
      <TestWrapper>
        <FormMultiSelectField
          name="test"
          label="Test MultiSelect"
          options={[{ label: 'A', value: 'a' }]}
        />
      </TestWrapper>,
    );
    expect(screen.getByLabelText('Test MultiSelect')).toBeInTheDocument();
  });
});
