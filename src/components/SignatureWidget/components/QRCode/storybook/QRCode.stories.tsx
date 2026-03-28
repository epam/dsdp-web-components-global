import React from 'react';
import { StoryFn, Meta } from '@storybook/react/types-6-0';
import QRCode, { QRCodeProps } from '..';

export default {
  title: 'Components/SignatureWidget/QRCode',
  component: QRCode,
  args: {
    url: 'http:test.com',
    // eslint-disable-next-line max-len
    qrCode: 'iVBORw0KGgoAAAANSUhEUgAAAtIAAALSAQMAAADKpKTpAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAGUExURQAAAP///6XZn90AAAAJcEhZcwAADsMAAA7DAcdvqGQAAAO2SURBVHja7d1BkqpADIDhply49AgcxaPp0TgKR3DpwjJvbDokadp5Vr1X00zVn82g0B/sDElgUiMu8rQPg8gtpbOIfvG1KfJIaRS5vvbey+ZngY2NjY2Njf2j9kF8zC97jauB+e9JZPJrnT0E5oaNjY2NjY29E7tspaPZmyXOzjlE2h54T7WIjY2NjY2NvUdb8qbWCtyB52rvEtjY2NjY2Ni/0F4i1wrcgRrY2NjY2NjY/8V28fZ+Xm/iXX9eXo38o9kusLGxsbGxsXdhb+JSlsxl0xXr3eZHc3jY2NjY2NjYPW1pxTJvr1nCqd6teUedOMSYsLGxsbGxsTvbOXSMfjOHJ/4Ru0No1YslDuN3tQJsbGxsbGzsbraWAOSVGhzLnmc4zQK6hdZHeIY1qVzPEhM2NjY2NjZ2ZzuHqwZoIyDVtQKXQ4Te/xIu70gxsLGxsbGxsTvaccavES6HcKN7Y6kV6Ixf0rxDxQkbGxsbGxu7sx1G9/Shu/X5O00n3PvwxPf+W7YO/SdsbGxsbGzsj2zJP9/5cbnN7PzF388nu4hH+J2fw4y+lJiwsbGxsbGxu9uPZt3+WD7HHELjYN17KTfxg83uYWNjY2NjY+/Flnc5xBhsWxL3bnIIC2xsbGxsbOwd2C5mawTk0wwKhubBEuFlt+6MUhr52NjY2NjY2H1tHaPXaoBLHNS+hdVn3/sfGn0EN5iPjY2NjY2N3d8WKwEkK/WLnea8nfHTqsCxPg02NjY2Njb2ruw6h1hithm/yY/uxVqBbrqwq8XGxsbGxsbuabtSv8Va6q9tVzZwBQKtL7hZ/tJvwMbGxsbGxv6b7X7nrQbv2u6D7V0ei68L/DqHJ+F+XqocAhsbGxsbG7uX7cLN4aVQwnfleP1Kn5+Py/Pf0BPAxsbGxsbG7mg3cggJdfscaw6h78lpXM9YMoyEjY2NjY2NvQc76RL7sNquVuBLAEWRcj0x9IwTNjY2NjY2dmdbWrHmA9ftkjru4TSaQ5ywsbGxsbGx+9uNcK+z1f8RX+cQy6ab8XPzAs2pQWxsbGxsbOwudqP3L5YarGMA7hgDV1vKmiqwsbGxsbGxu9tlIs+/q36JesZPcmqgX11TK3RIABsbGxsbG3vv9tNqCoe6bODekxMCGxsbGxsb+x9t0Xtz/Z139f0wsJfsIsRqANjY2NjY2Ng7sl1oDuHSCX0fXmzpj80cYo6nxMbGxsbGxu5rb6JRK5BSILjZUWNVtx/C6L28nfHDxsbGxsbG/hlbpj/xY5fDpB7r1gAAAABJRU5ErkJggg==',
    title: 'title',
    description: 'description',
    timerText: 'timerText',
  },
} as Meta;

const Template: StoryFn<QRCodeProps> = (args) => <QRCode {...args} />;

export const Simple = Template.bind({});
