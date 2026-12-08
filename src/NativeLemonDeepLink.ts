import type {TurboModule} from 'react-native';
import type {EventEmitter, UnsafeObject} from 'react-native/Libraries/Types/CodegenTypes';
import {TurboModuleRegistry} from 'react-native';

export type NativeDeepLink = {
  id: string;
  url: string;
  pathname: string;
  params: UnsafeObject;
  metadata: UnsafeObject;
  campaign?: UnsafeObject;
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
  track(name: string, properties: UnsafeObject): Promise<void>;
  readonly onLink: EventEmitter<NativeDeepLink>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('LemonDeepLink');
