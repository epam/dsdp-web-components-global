/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-var-requires, max-classes-per-file
import { type ReadKeyResponse } from '../../types/signature';

const EU = {
  EndUser: class {
    static EventType: any;

    constructor() {
      this.m_promises = [];
    }

    m_promises: unknown[];

    ResetPrivateKey() {
      throw new Error('Method not implemented.');
    }

    ReadPrivateKey() {
      throw new Error('Method not implemented.');
    }

    AddEventListener(_eventType: string, listener: (e: { url: string, qrCode: string }) => void) {
      listener({ url: '', qrCode: '' });
    }

    SignData() {
      throw new Error('Method not implemented.');
    }
  },
};

const { EndUser } = EU;

export {
  EndUser,
};

export type EndUserType = InstanceType<typeof EndUser>;

class SignatureLib {
  public lib: EndUserType;

  public SIGN_WIDGET_ID: string;

  public SIGN_WIDGET_URI: string;

  public SIGN_WIDGET_PARENT_ID: string;

  constructor(signWidgetParentId: string, signWidgetUri: string, signWidgetId: string) {
    this.SIGN_WIDGET_PARENT_ID = signWidgetParentId;
    this.SIGN_WIDGET_ID = signWidgetId;
    this.SIGN_WIDGET_URI = signWidgetUri;

    const iframe = document.getElementById(this.SIGN_WIDGET_ID);
    if (iframe) {
      iframe.remove();
    }
    // stub mode
    const stubIframe = document.createElement('iframe');
    stubIframe.id = this.SIGN_WIDGET_ID;
    document.getElementById(this.SIGN_WIDGET_PARENT_ID)?.appendChild(stubIframe);
    stubIframe.src = 'about:blank';

    this.lib = {
      m_promises: [],
      ResetPrivateKey: () => Promise.resolve(),
      ReadPrivateKey: (() => Promise.resolve('stub')),
      AddEventListener: (
        _eventType: string,
        listener: (e: { url: string, qrCode: string }
        ) => void,
      ) => listener({ url: '', qrCode: '' }),
      SignData: () => Promise.resolve('stub-signature'),
    };
  }

  resetKey = async () => {
    return this.lib.ResetPrivateKey();
  };

  readPrivateKey = async (): Promise<ReadKeyResponse[]> => {
    return this.lib.ReadPrivateKey() as unknown as Promise<ReadKeyResponse[]>;
  };

  clearPromises = () => {
    this.lib.m_promises = [];
  };

  signData = async (_: string) => {
    try {
      const sign = await this.lib.SignData();
      return sign;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      if (typeof error === 'string') {
        throw new Error(error);
      }
      throw new Error((error as Error).message);
    }
  };

  addEventListener = async (
    eventType: string,
    listener: (event: { url: string; qrCode: string }) => void,
  ): Promise<void> => {
    return this.lib.AddEventListener(eventType, listener);
  };
}

export default SignatureLib;
