import React from 'react';
import { StoryFn, Meta } from '@storybook/react/types-6-0';
import Error, { ErrorProps } from '..';

export default {
  title: 'Components/SignatureWidget/Error',
  component: Error,
  args: {
    message: 'error message',
    buttonText: 'Назад',
  },
} as Meta;

const Template: StoryFn<ErrorProps> = (args) => <Error {...args} />;

export const Simple = Template.bind({});
