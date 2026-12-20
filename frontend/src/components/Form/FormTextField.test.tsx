import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { FormTextField } from './FormTextField';
import { useForm, FormProvider } from 'react-hook-form';

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const methods = useForm({ defaultValues: { test: '' } });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('FormTextField', () => {
  it('renders correctly', () => {
    render(
      <TestWrapper>
        <FormTextField name="test" label="Test Label" />
      </TestWrapper>,
    );
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });
});
