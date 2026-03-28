import React from 'react';
import { StoryFn, Meta } from '@storybook/react/types-6-0';
import SignatureWidget from '..';
import { SignatureWidgetProps } from '../SignatureWidget';

export default {
  title: 'Components/SignatureWidget',
  component: SignatureWidget,
  args: {
    signWidgetUri: '',
    changeKeyButtonCaption: 'signWidget.changeKeyButton',
    signButtonCaption: 'signWidget.signButton',
    signDataTitle: 'signWidget.signDataTitle',
    readKeyTitle: 'signWidget.readKeyTitle',
    organizationCaption: 'signWidget.organization',
    rnokppCaption: 'signWidget.rnokpp',
    edrpouCaption: 'signWidget.edrpou',
    digitalSignatureInfo: 'signWidget.digitalSignatureInfo',
    dataToSign: { someVar: 'to sign ' },
    onSignText: () => undefined,
    errorButtonCaption: 'Back',
    qrCode: {
      title: 'title',
      description: 'description',
      timerText: 'timerText',
      errorMessage: 'error message',
    },
  },
} as Meta;

const Template: StoryFn<SignatureWidgetProps> = (args) => <SignatureWidget {...args} />;

export const Global = Template.bind({});
