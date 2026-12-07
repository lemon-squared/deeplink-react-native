# Lemon DeepLink React Native SDK

Bare React Native integration for Lemon DeepLink.

## Architecture

- TurboModule + React Native Codegen on the New Architecture.
- Bridges the canonical native Swift and Kotlin SDKs.
- Exposes typed resolved links, initial-link retrieval and event tracking.
- Leaves navigation to the host application.

No Expo dependency and no duplicate networking, matching or attribution implementation.

## Package

- `@lemonsquared/deeplink` — bare React Native package.

## Status

Native SDKs are being stabilised before the bridge is connected to their distributable iOS and Android packages. The bridge will target supported bare React Native releases with the New Architecture enabled.
