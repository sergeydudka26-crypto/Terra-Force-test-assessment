import type { Meta, StoryObj } from '@storybook/react';
import { CreateButton, EditIconButton, DeleteIconButton } from './Buttons';
import React from 'react';

const meta = {
  title: 'UI/Buttons',
  component: CreateButton,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof CreateButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Create: Story = {
  args: {
    href: '#',
    children: 'Create',
  },
};

export const Edit: Story = {
    args: {
        href: '#',
        children: '',
    },
    render: () => <EditIconButton onClick={() => {}} />,
};

export const Delete: Story = {
    args: {
        href: '#',
        children: '',
    },
    render: () => <DeleteIconButton onClick={() => {}} />,
};
