import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';
import SignatureService from './signature';

// The eusign vendor library is not shipped with this package; the service runs in stub mode.
describe('Signature service', () => {
  const parentId = 'some-parent-id';
  const widgetUri = 'some-widget-uri';
  const widgetId = 'some-widget-id';
  const createService = () => new SignatureService(parentId, widgetUri, widgetId);

  beforeEach(() => {
    const parent = document.createElement('div');
    parent.id = parentId;
    document.body.appendChild(parent);
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('should keep widget configuration', () => {
    const service = createService();
    expect(service.SIGN_WIDGET_PARENT_ID).toBe(parentId);
    expect(service.SIGN_WIDGET_URI).toBe(widgetUri);
    expect(service.SIGN_WIDGET_ID).toBe(widgetId);
  });

  it('should mount a stub iframe into the parent element', () => {
    createService();
    const iframe = document.getElementById(widgetId) as HTMLIFrameElement;
    expect(iframe).toBeInstanceOf(HTMLIFrameElement);
    expect(iframe.parentElement?.id).toBe(parentId);
    expect(iframe.getAttribute('src')).toBe('about:blank');
  });

  it('should remove a previously mounted iframe', () => {
    createService();
    createService();
    expect(document.querySelectorAll(`#${widgetId}`)).toHaveLength(1);
  });

  it('resetKey should resolve', async () => {
    await expect(createService().resetKey()).resolves.toBeUndefined();
  });

  it('readPrivateKey should resolve stub key', async () => {
    await expect(createService().readPrivateKey()).resolves.toBe('stub');
  });

  it('signData should resolve stub signature', async () => {
    await expect(createService().signData('some sign data')).resolves.toBe('stub-signature');
  });

  it('signData should rethrow library errors as Error', async () => {
    const service = createService();
    service.lib.SignData = () => { throw new Error('Some lib error'); };
    await expect(service.signData('some sign data')).rejects.toEqual(new Error('Some lib error'));
  });

  it('signData should wrap string errors into Error', async () => {
    const service = createService();
    // eslint-disable-next-line @typescript-eslint/no-throw-literal
    service.lib.SignData = () => { throw 'Some string error'; };
    await expect(service.signData('some sign data')).rejects.toEqual(new Error('Some string error'));
  });

  it('addEventListener should notify listener with empty QR data', async () => {
    const listener = vi.fn();
    await createService().addEventListener('some-event', listener);
    expect(listener).toHaveBeenCalledWith({ url: '', qrCode: '' });
  });

  it('clearPromises should reset pending promises', () => {
    const service = createService();
    service.lib.m_promises = [Promise.resolve()];
    service.clearPromises();
    expect(service.lib.m_promises).toEqual([]);
  });
});
