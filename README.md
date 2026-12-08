# Lemon DeepLink React Native SDK

Bare React Native integration for Lemon DeepLink.

## Architecture

- TurboModule + React Native Codegen on the New Architecture.
- Bridges the canonical native Swift and Kotlin SDKs.
- Exposes typed resolved links, initial-link retrieval and event tracking.
- Leaves navigation to the host application.

No Expo dependency and no duplicate networking, matching or attribution implementation.

## JavaScript API

```ts
import * as DeepLink from '@lemonsquared/deeplink';

await DeepLink.initialize({
  apiBaseUrl: 'https://api.example.com',
  publishableKey: 'YOUR_PUBLISHABLE_KEY',
  customSchemes: ['myapp'],
  shouldUseClipboard: true,
});

DeepLink.addLinkListener(link => {
  // Navigate using your app's own router.
});

DeepLink.start();

const initialLink = await DeepLink.getInitialLink();
// Forward incoming URLs from the host app's Linking integration:
const link = await DeepLink.handleURL(incomingUrl);
```

## Package

- `@lemonsquared/deeplink`
- React Native 0.76+; New Architecture / TurboModules required
- Bare React Native; no Expo runtime dependency

## Status

The TypeScript facade and Codegen contract are defined. Native iOS/Android bridge implementations are gated on distributable Swift and Kotlin SDK artifacts. See [the native adapter contract](docs/native-adapter-contract.md). This repository does not yet claim a fully installable native bridge.
