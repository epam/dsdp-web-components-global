import React from 'react';
import clsx from 'clsx';
import { WithStyles } from '@material-ui/core';
import Button, { ButtonVariants } from '#web-components/components/Button';
import Typography from '#web-components/components/Typography';
import { ButtonComponent } from '#web-components/components/Form/types';
import EntityInfo from '#web-components/components/EntityInfo';
import FlashMessage from '#web-components/components/FlashMessage';
import Grid from '#web-components/components/Grid';
import { Subject, firstValueFrom } from 'rxjs';
import { type WithMediaQueryProps } from '#web-components/hoc/withMediaQuery';
import Modal from '#web-components/components/Modal';
import { ReadKeyResponse } from './types/signature';
import SignatureService from './services/signature';
import styles from './SignatureWidget.styles';
import ButtonGroup from './components/ButtonGroup';
import QRCodeBlock, { QRCodeProps } from './components/QRCode';
import Error from './components/Error';
import MobileViewComponent from './components/MobileViewComponent';

const SIGN_WIDGET_PARENT_ID = 'sign-widget-parent';
const SIGN_WIDGET_ID = 'sign-widget';

export interface SignatureWidgetProps {
  onLoadingChange?: (isLoading: boolean) => void;
  onSignText: (text: string) => void;
  onSignKeyReady?: (status: boolean) => void;
  onNavigation?: (actionCode: string) => void;
  dataToSign: Record<string, unknown> | string;
  xpathConfig?: {
    changeKeyButton?: string,
    signButton?: string,
  };
  changeKeyButtonCaption: string;
  signButtonCaption: string;
  signDataTitle: string;
  readKeyTitle: string;
  organizationCaption: string;
  rnokppCaption: string;
  edrpouCaption: string;
  signWidgetUri: string;
  digitalSignatureInfo?: string | React.ReactNode;
  // eslint-disable-next-line react/no-unused-prop-types
  signWidgetHeight?: number;
  signWidgetParentId?: string;
  signWidgetId?: string;
  navigationButton?: ButtonComponent[];
  errorButtonCaption?: string;
  qrCode?: Pick<QRCodeProps, 'title' | 'description' | 'timerText'> & { errorMessage: string };
  infoMessage?: React.ReactElement;
  i18n?: {
    t: (key?: string, options?: Record<string, string>) => string,
  };
  mobile: {
    title: string;
    description: string;
    buttonText: string;
    titleModal: string;
  }
}

export interface Props extends SignatureWidgetProps, WithMediaQueryProps, WithStyles<typeof styles> { }

type State = Pick<QRCodeProps, 'url' | 'qrCode'> & {
  keyInfo: ReadKeyResponse[] | null | 'stub',
  isSignKeyReady: boolean,
  error: string,
  isShowModalWithSignWidget: boolean,
};

export default class SignatureWidget extends React.Component<Props, State> {
  state = {
    isSignKeyReady: false,
    keyInfo: null,
    url: '',
    qrCode: '',
    error: '',
    isShowModalWithSignWidget: false,
  };

  timeout$: Subject<unknown> = new Subject();

  setLoading = this.props.onLoadingChange || (() => undefined);

  onSignKeyReady = this.props.onSignKeyReady || (() => undefined);

  onNavigation = this.props.onNavigation || (() => undefined);

  signLib: SignatureService | null = null;

  iframe: HTMLElement | null = null;

  componentDidMount() {
    const { isLessThanTabletL } = this.props;
    if (!isLessThanTabletL) {
      this.setLoading(true);
      this.init();
    }
  }

  componentDidUpdate(prevProps: Props) {
    const { isLessThanTabletL } = this.props;
    if (!isLessThanTabletL && prevProps.isLessThanTabletL !== isLessThanTabletL) {
      this.init();
    }
  }

  componentWillUnmount() {
    this.iframe?.removeEventListener('load', this.onLoadIframe);
  }

  init = () => {
    const {
      signWidgetUri,
      signWidgetParentId = SIGN_WIDGET_PARENT_ID,
      signWidgetId = SIGN_WIDGET_ID,
    } = this.props;
    const instance = new SignatureService(signWidgetParentId, signWidgetUri, signWidgetId);
    this.iframe = document.getElementById(instance.SIGN_WIDGET_ID);
    this.iframe?.addEventListener('load', this.onLoadIframe);
    this.iframe?.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    this.signLib = instance;
  };

  onLoadIframe = () => {
    this.signLib
      ?.readPrivateKey()
      .then((data) => {
        this.handleChange('keyInfo')(data);
        this.handleChange('isSignKeyReady')(true);
        this.onSignKeyReady(true);
        if (this.props.isLessThanTabletL) {
          this.setState({ isShowModalWithSignWidget: false });
        }
      })
      .catch((e) => {
        this.handleChange('isSignKeyReady')(false);
        this.onSignKeyReady(false);
        this.handleChange('error')(e.message);
      });
    this.setLoading(false);
  };

  handleResetKey = () => {
    this.handleChange('isSignKeyReady')(false);
    this.handleChange('keyInfo')(null);
    this.handleChange('error')(null);
    this.timeout$ = new Subject();

    if (this.props.isLessThanTabletL) {
      this.signLib?.clearPromises();
    } else {
      this.signLib
        ?.resetKey()
        .then(() => {
          return this.signLib?.readPrivateKey();
        })
        .then((data) => {
          this.handleChange('keyInfo')(data || null);
          this.handleChange('isSignKeyReady')(true);
          this.handleChange('qrCode')(null);
        })
        .catch((e) => {
          this.handleChange('isSignKeyReady')(false);
          this.handleChange('error')(e.message);
        });
    }
  };

  handleSignText = () => {
    const dataToSign = typeof (this.props.dataToSign) === 'string'
      ? this.props.dataToSign : JSON.stringify(this.props.dataToSign);

    const { url, qrCode: QRCode } = this.state;
    const showLoader = !(url && QRCode);
    this.setLoading(showLoader);

    Promise.race([this.signLib?.signData(dataToSign), firstValueFrom(this.timeout$)])
      .then((sign) => {
        this.props.onSignText(sign as string);
      })
      .catch((e) => {
        this.handleChange('error')(e.message);
      })
      .finally(() => {
        this.handleChange('qrCode')(null);
        this.setLoading(false);
      });
  };

  handleChange = (name: keyof State) => (value: boolean | ReadKeyResponse[] | null | string) => {
    this.setState({
      [name]: value,
    } as unknown as State);
  };

  handleTime = (time: number) => {
    if (time === 0) {
      this.timeout$.error({ message: this.props.qrCode?.errorMessage });
    }
  };

  handleShowModalWithSignWidget = () => {
    this.setState((prevState) => ({
      isShowModalWithSignWidget: !prevState.isShowModalWithSignWidget,
    }));
  };

  render() {
    const {
      classes,
      xpathConfig,
      signButtonCaption,
      changeKeyButtonCaption,
      errorButtonCaption = 'back',
      signDataTitle,
      readKeyTitle,
      organizationCaption,
      rnokppCaption,
      edrpouCaption,
      navigationButton,
      infoMessage,
      qrCode: qrCodeProps,
      digitalSignatureInfo,
      i18n,
      mobile,
      isLessThanTabletL,
    } = this.props;
    const {
      isSignKeyReady, keyInfo: keyInfoUnknown, url, qrCode: QRCode, error, isShowModalWithSignWidget,
    } = this.state;
    const keyInfo = keyInfoUnknown as State['keyInfo'];
    const showQRCode = url && QRCode && qrCodeProps && keyInfo && !error;
    const showSignElements = isSignKeyReady && keyInfo && !showQRCode && !error;
    const showKeyInfo = showSignElements && keyInfo !== 'stub';
    const showSignButton = showSignElements;
    const hideWidget = isSignKeyReady || error;
    const title = isSignKeyReady ? signDataTitle : readKeyTitle;

    return (
      <div>
        {
          title && (
            <Typography variant="h2" className={classes.title}>
              {title}
            </Typography>
          )
        }
        {keyInfo !== 'stub' && infoMessage}
        {digitalSignatureInfo && (
          <FlashMessage status="info" size="small" message={digitalSignatureInfo} />
        )}
        {isLessThanTabletL ? (
          <>
            {!showKeyInfo && (
            <MobileViewComponent
              title={mobile.title}
              description={mobile.description}
              buttonText={mobile.buttonText}
              onClick={this.handleShowModalWithSignWidget}
            />
            )}
            <Modal
              fullScreen
              hasCloseBtn
              keepMounted
              isOpen={isShowModalWithSignWidget}
              onOpenChange={this.handleShowModalWithSignWidget}
              title={mobile.titleModal}
              onEntered={this.init}
            >
              <div
                id={SIGN_WIDGET_PARENT_ID}
                className={clsx(classes.frameContainer, classes.modalContent)}
              />
            </Modal>
          </>
        ) : (
          <div
            id={SIGN_WIDGET_PARENT_ID}
            className={clsx(classes.frameContainer, hideWidget && classes.hide)}
          />
        )}

        {error && (
          <Error
            message={error}
            buttonText={errorButtonCaption}
            onClick={this.handleResetKey}
          />
        )}
        {showQRCode && (
          <QRCodeBlock
            url={url}
            qrCode={QRCode}
            title={qrCodeProps?.title}
            description={qrCodeProps?.description}
            timerText={qrCodeProps?.timerText}
            onTime={this.handleTime}
          />
        )}
        {showKeyInfo && (
          <EntityInfo
            title={keyInfo[0].infoEx.subjFullName}
            data={[
              { label: organizationCaption, value: keyInfo[0].infoEx.subjOrg },
              { label: rnokppCaption, value: keyInfo[0].infoEx.subjDRFOCode },
              ...(keyInfo[0].infoEx.subjEDRPOUCode
                ? [{ label: edrpouCaption, value: keyInfo[0].infoEx.subjEDRPOUCode }]
                : []),
            ]}
          />
        )}
        {showSignButton && (
          <Grid container className={classes.buttonContainer} justifyContent="flex-start">
            {showKeyInfo && (
              <Grid item>
                <Button
                  onClick={this.handleResetKey}
                  className={classes.button}
                  variant={ButtonVariants.secondary}
                  data-xpath={xpathConfig?.changeKeyButton}
                  size="large"
                >
                  {changeKeyButtonCaption}
                </Button>
              </Grid>
            )}
            <Grid item>
              <Button
                onClick={this.handleSignText}
                className={classes.button}
                data-xpath={xpathConfig?.signButton}
                size="large"
              >
                {signButtonCaption}
              </Button>

            </Grid>
          </Grid>
        )}
        {!!navigationButton && (
          <ButtonGroup
            buttons={navigationButton}
            onClick={this.onNavigation}
            i18n={i18n}
          />
        )}
      </div>
    );
  }
}
