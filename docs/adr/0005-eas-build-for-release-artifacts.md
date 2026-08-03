# 5. EAS Build for release artifacts, EAS Submit deferred

- **Status:** accepted
- **Date:** 2026-08-03

## Context

A tagged release needs to produce an installable Android file and an
installable iOS file, attached to a GitHub release, the same way
[lbc-prix-m2](https://github.com/mpek29/lbc-prix-m2)'s release workflow
attaches a signed `.xpi` and a Chrome `.zip`.

Managed Expo apps do not have a local `android/` or `ios/` project checked
in, so there is no `./gradlew assembleRelease` to shell out to without first
running `expo prebuild`, which regenerates native projects CI would then have
to cache or rebuild every run, and iOS release signing needs a macOS runner
and Apple credentials regardless of how the build itself happens. EAS Build
runs both platforms from the same managed project, on Expo's infrastructure,
without a macOS runner in this repository's own CI minutes.

Distribution is a separate question. EAS Submit can push a build straight to
TestFlight and the Play Store's internal track. The handoff's own README says
publishing to both stores is explicitly the _next_ phase, not this one:
"next will be to publish and both store at the same time" is future work
listed alongside the developer account the app will ship under. Wiring store
submission into the same workflow that produces install files would mean
either failing every release until store credentials exist, or silently
skipping a step whose absence should be visible.

## Decision

The tag-triggered release workflow (`.github/workflows/release.yml`) runs
`eas build` for both platforms on the `preview` profile (internal
distribution, an Android `.apk` and an iOS `.ipa`) and attaches the resulting
files to a GitHub release, gated on an `EXPO_TOKEN` secret existing at all,
the same fail-fast-without-credentials shape lbc-prix-m2 uses for Firefox
signing.

A separate `eas submit` step exists in the same job, but only runs when
Apple/Google store credentials are present as secrets; it is skipped, not
failed, when they are not. Turning on store submission later is a matter of
adding secrets, not editing the workflow.

## Consequences

**What it buys.** One managed toolchain instead of two (EAS for the app,
something else for signing), and a release that fails loudly rather than
quietly if the one required secret is missing.

**What it costs.** EAS Build is a paid/rate-limited external service once
usage grows past the free tier, and a release depends on Expo's build queue
being up. Local `./gradlew`/`xcodebuild` builds have neither dependency, at
the cost of the CI complexity this ADR avoids.

**iOS install caveat.** An `.ipa` built for internal distribution still needs
its target device's UDID registered in the Apple Developer account (ad hoc
provisioning) to install outside TestFlight or the App Store; that is an
Apple platform constraint, not something this workflow can build around.
