import React from 'react';
import { StoryFn, Meta } from '@storybook/react-vite';

import AzSignatureWidget from '../AzSignatureWidget';

export default {
  title: 'Components/AzSignatureWidget',
  component: AzSignatureWidget,
} as Meta;
const Template: StoryFn<typeof AzSignatureWidget> = (args) => <AzSignatureWidget {...args} />;

export const Stub = Template.bind({});
Stub.args = {
  isSigningInProgress: true,
  signDetails: { verification_code: 1234 },
  i18n: { t: (key: string) => key } as any,
};
