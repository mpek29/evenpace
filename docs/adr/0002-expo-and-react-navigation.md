# 2. Expo (React Native) and React Navigation for the mobile app

- **Status:** accepted
- **Date:** 2026-08-03

## Context

The handoff's own README is explicit about the target: "a mobile app (iOS +
Android, built with Expo/React Native)... recreate these designs natively...
using proper React Native components, navigation (e.g. React Navigation), and
state management, not a WebView wrapper." The framework choice was made
before this repository existed; what's left to decide is how to use it well.

The alternative that comes up in every cross-platform discussion is a single
WebView shell around the static HTML prototype itself. It would be faster to
ship a first screen. It would also fail the actual brief: the prototype is
explicitly "not production code to copy directly", the app needs to feel
native (transitions, safe areas, keyboard handling), and a WebView cannot
produce a store-signable native binary on its own.

## Decision

Expo (managed workflow, EAS Build for native binaries) with React Navigation
for all routing: a root native stack, a bottom tab navigator for the four
main sections, nested stacks where the handoff shows one (Paramètres, the
plan-creation wizard).

## Consequences

**What it buys.** `expo install` resolves React Native / native-module
versions that are known to work together, which matters more than it sounds
once `react-native-svg`, `react-native-screens` and `react-native-safe-area-context`
are all in the tree. EAS Build removes the need for a local Xcode/Android
Studio toolchain in CI. React Navigation's typed param lists
(`src/navigation/types.ts`) catch a screen expecting a param nobody passed at
compile time instead of at a crash.

**What it costs.** Managed Expo means reaching for a config plugin instead of
editing native project files directly, on the rare occasion that's needed.
That trade only gets worse if the project needs a native module with no Expo
plugin; none of the current dependencies require one.
