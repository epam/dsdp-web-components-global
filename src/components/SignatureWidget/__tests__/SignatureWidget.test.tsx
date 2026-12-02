import React from 'react';
import {
  afterEach, describe, expect, it, vi,
} from 'vitest';
import { ButtonComponent } from '#web-components/components/Form/types';
import {
  render, screen, fireEvent, waitFor,
} from '#web-components-regional/utils/testUtils';
import SignatureWidget, { type Props } from '../SignatureWidget';

// Lets a test replace readPrivateKey of the (stub) signature service; real stub behaviour otherwise
const serviceOverrides = vi.hoisted(() => ({
  readPrivateKey: null as null | (() => Promise<unknown>),
}));

vi.mock('../services/signature', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/signature')>();
  class SignatureServiceWithOverrides extends actual.default {
    constructor(...args: ConstructorParameters<typeof actual.default>) {
      super(...args);
      if (serviceOverrides.readPrivateKey) {
        this.readPrivateKey = serviceOverrides.readPrivateKey as typeof this.readPrivateKey;
      }
    }
  }
  return { ...actual, default: SignatureServiceWithOverrides };
});

const SIGN_WIDGET_ID = 'sign-widget';

const getProps = (overrides: Partial<Props> = {}) => ({
  classes: {},
  isLessThanTabletL: false,
  dataToSign: { some: 'data' },
  onSignText: vi.fn(),
  onLoadingChange: vi.fn(),
  onSignKeyReady: vi.fn(),
  onNavigation: vi.fn(),
  changeKeyButtonCaption: 'change key',
  signButtonCaption: 'sign',
  signDataTitle: 'sign data title',
  readKeyTitle: 'read key title',
  organizationCaption: 'organization',
  rnokppCaption: 'rnokpp',
  edrpouCaption: 'edrpou',
  errorButtonCaption: 'back',
  signWidgetUri: 'some-widget-uri',
  mobile: {
    title: 'mobile title',
    description: 'mobile description',
    buttonText: 'mobile button',
    titleModal: 'mobile modal title',
  },
  ...overrides,
}) as unknown as Props;

const loadSignWidget = () => {
  const iframe = document.getElementById(SIGN_WIDGET_ID) as HTMLIFrameElement;
  fireEvent.load(iframe);
};

describe('SignatureWidget', () => {
  afterEach(() => {
    serviceOverrides.readPrivateKey = null;
  });

  describe('desktop', () => {
    it('should mount sign widget iframe and show read key title', () => {
      const props = getProps();
      render(<SignatureWidget {...props} />);

      expect(screen.getByText('read key title')).toBeInTheDocument();
      const iframe = document.getElementById(SIGN_WIDGET_ID);
      expect(iframe).toBeInstanceOf(HTMLIFrameElement);
      expect(iframe).toHaveAttribute('sandbox', 'allow-scripts allow-same-origin');
      expect(props.onLoadingChange).toHaveBeenCalledWith(true);
    });

    it('should read the key when iframe is loaded and allow signing', async () => {
      const props = getProps();
      render(<SignatureWidget {...props} />);

      loadSignWidget();

      expect(props.onLoadingChange).toHaveBeenLastCalledWith(false);
      expect(await screen.findByText('sign data title')).toBeInTheDocument();
      expect(props.onSignKeyReady).toHaveBeenCalledWith(true);
      expect(screen.getByRole('button', { name: 'sign' })).toBeInTheDocument();
      // stub key has no owner info, so there is no key to change
      expect(screen.queryByRole('button', { name: 'change key' })).not.toBeInTheDocument();
    });

    it('should pass the signature to onSignText', async () => {
      const props = getProps();
      render(<SignatureWidget {...props} />);
      loadSignWidget();

      fireEvent.click(await screen.findByRole('button', { name: 'sign' }));

      await waitFor(() => expect(props.onSignText).toHaveBeenCalledWith('stub-signature'));
      expect(props.onLoadingChange).toHaveBeenLastCalledWith(false);
    });

    it('should show error when key reading fails', async () => {
      serviceOverrides.readPrivateKey = () => Promise.reject(new Error('key error'));
      const props = getProps();
      render(<SignatureWidget {...props} />);

      loadSignWidget();

      expect(await screen.findByText('key error')).toBeInTheDocument();
      expect(props.onSignKeyReady).toHaveBeenCalledWith(false);
      expect(screen.getByRole('button', { name: 'back' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'sign' })).not.toBeInTheDocument();
    });

    it('should read the key again after going back from error', async () => {
      // happy-dom also fires a native load for the about:blank iframe, so reads may repeat
      const readPrivateKey = vi.fn()
        .mockResolvedValue('stub')
        .mockRejectedValueOnce(new Error('key error'));
      serviceOverrides.readPrivateKey = readPrivateKey;
      const props = getProps();
      render(<SignatureWidget {...props} />);
      loadSignWidget();

      fireEvent.click(await screen.findByRole('button', { name: 'back' }));

      expect(await screen.findByRole('button', { name: 'sign' })).toBeInTheDocument();
      expect(screen.queryByText('key error')).not.toBeInTheDocument();
      expect(readPrivateKey.mock.calls.length).toBeGreaterThanOrEqual(2);
    });
  });

  it('should call onNavigation with navigation button action code', () => {
    const navigationButton = [{
      type: 'button', label: 'go back', key: 'back', theme: 'secondary', actionCode: 'go-back',
    }] as ButtonComponent[];
    const props = getProps({ navigationButton });
    render(<SignatureWidget {...props} />);

    fireEvent.click(screen.getByRole('button', { name: 'go back' }));

    expect(props.onNavigation).toHaveBeenCalledWith('go-back');
  });

  describe('mobile', () => {
    it('should show mobile view instead of mounting the widget', () => {
      const props = getProps({ isLessThanTabletL: true });
      render(<SignatureWidget {...props} />);

      expect(screen.getByText('mobile title')).toBeInTheDocument();
      expect(screen.getByText('mobile description')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'mobile button' })).toBeInTheDocument();
      expect(document.getElementById(SIGN_WIDGET_ID)).toBeNull();
      expect(props.onLoadingChange).not.toHaveBeenCalled();
    });
  });
});
