import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PasswordGenerator, PasswordStrength } from './PasswordGenerator';

const meta = {
  title: 'Form/Password',
  component: PasswordGenerator,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof PasswordGenerator>;

export default meta;

export const Generator: StoryObj<typeof PasswordGenerator> = {
  args: {
    label: 'Generate password',
    onGenerate: () => {},
  },
};

export const Strength: StoryObj<typeof PasswordStrength> = {
  render: (args) => <PasswordStrength {...args} />,
  args: {
    password: 'password123',
    label: 'Strength',
  },
};
