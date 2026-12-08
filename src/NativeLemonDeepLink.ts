import type {CodegenTypes, TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export type NativeDeepLink = {
  id: string;
  url: string;
  pathname: string;
  params: CodegenTypes.UnsafeObject;
  metadata: CodegenTypes.UnsafeObject;
  campaign?: CodegenTypes.UnsafeObject;
  matchType: string;
  linkId?: string;
  clickId?: string;
};

export type NativeDeepLinkOptions = {
  apiBaseUrl: string;
  publishableKey: string;
  customSchemes?: Array<string>;
  shouldUseClipboard?: boolean;
  sdkVersion?: string;
  appVersion?: string;
};

export interface Spec extends TurboModule {
  initialize(options: NativeDeepLinkOptions): Promise<boolean>;
  start(): void;
  getInitialLink(): Promise<NativeDeepLink | null>;
  handleURL(url: string): Promise<NativeDeepLink | null>;
  track(name: string, properties: CodegenTypes.UnsafeObject): Promise<void>;
  onLink(callback: (link: NativeDeepLink) => void): CodegenTypes.EventSubscription;
}

export default TurboModuleRegistry.getEnforcing<Spec>('LemonDeepLink');
