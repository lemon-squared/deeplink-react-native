import NativeLemonDeepLink, {
  type NativeDeepLink,
  type NativeDeepLinkOptions,
} from './NativeLemonDeepLink';

export type DeepLink = NativeDeepLink;
export type DeepLinkOptions = NativeDeepLinkOptions;
export type DeepLinkListener = (link: DeepLink) => void;

/** Configure the native iOS and Android SDK bridge once during app startup. */
export function initialize(options: DeepLinkOptions): Promise<boolean> {
  return NativeLemonDeepLink.initialize(options);
}

/** Start non-blocking installation registration and deferred matching. */
export function start(): void {
  NativeLemonDeepLink.start();
}

/** Return the resolved cold-start link, if one exists. */
export function getInitialLink(): Promise<DeepLink | null> {
  return NativeLemonDeepLink.getInitialLink();
}

/** Resolve a URL delivered by the host app's Linking / activity lifecycle. */
export function handleURL(url: string): Promise<DeepLink | null> {
  return NativeLemonDeepLink.handleURL(url);
}

/** Subscribe to links resolved by the native SDK. */
export function addLinkListener(listener: DeepLinkListener) {
  return NativeLemonDeepLink.onLink(listener);
}

/** Send a first-party SDK event. */
export function track(
  name: string,
  properties: Record<string, unknown> = {},
): Promise<void> {
  return NativeLemonDeepLink.track(name, properties);
}
