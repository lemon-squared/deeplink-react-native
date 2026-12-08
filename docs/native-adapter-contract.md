# Native adapter contract

The React Native package is a TurboModule + Codegen facade over the canonical Swift and Kotlin SDKs. It must not implement HTTP, attribution, install-referrer or deferred-match logic itself.

## Required native behaviour

- `initialize` constructs the platform SDK client and stores it for the process lifetime.
- `start` starts registration and deferred matching asynchronously; it must never block app startup.
- `getInitialLink` returns the cold-start result once, then returns null on subsequent reads.
- `handleURL` forwards the URL to the native SDK and returns the resolved result.
- `onLink` emits the same typed payload delivered by the native SDK callback.
- `track` forwards to the native SDK event API.
- All navigation remains in JavaScript; the bridge only emits/returns link data.

## Lifecycle ownership

The host application must forward incoming URLs from React Native Linking and native app/scene lifecycle callbacks without handling the same URL twice. The native SDK remains responsible for URL validation, matching, duplicate suppression and direct-link precedence.

## Distribution dependency gate

The bridge must link the published Swift Package/CocoaPod and Android Maven artifact for the native SDKs. Do not copy SDK implementation files into this repository or ship a bridge that silently falls back to a second networking/matching implementation. Platform bridge source is intentionally gated on those distributable artifacts being available.
