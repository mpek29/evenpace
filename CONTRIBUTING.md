# Contributing

## Setup

```bash
nvm use          # or any Node >= 20.12
npm ci
npm run start     # opens the Expo dev server; scan the QR code with Expo Go
```

`npm run verify` runs what CI runs. If it passes locally it passes in CI.

## Where code goes

Read [docs/architecture.md](docs/architecture.md) first, it is short. The
rule that matters: dependencies point inward, and ESLint will tell you when
they do not.

| If you are changing...                            | Go to             |
| ------------------------------------------------- | ----------------- |
| pace, VMA, duration or date math                  | `src/core/`       |
| how a plan's weeks and sessions are generated     | `src/core/plan/`  |
| a colour, font size or spacing value              | `src/design/`     |
| which icon a role maps to                         | `src/icons/`      |
| a reusable component (Button, Card, ProgressRing) | `src/ui/`         |
| AsyncStorage, fonts, other device APIs            | `src/platform/`   |
| a zustand store                                   | `src/state/`      |
| mock data standing in for a backend               | `src/data/`       |
| a screen from the handoff                         | `src/screens/`    |
| a stack, tab navigator or param type              | `src/navigation/` |

If a screen needs a calculation that isn't in `src/core/` yet, add it there
and import it, rather than computing it inline. That's the difference between
a number `core/plan/generate-plan.test.ts` can pin down and one that can only
be checked by reading a rendered screen.

## Matching the handoff

The original design handoff (screens, brand identity, app icon source, one
screenshot per screen/state) is not part of this repository; work from
[docs/architecture.md](docs/architecture.md) and the screens already built
for the copy, colours and layout conventions to extend. Every screen not yet
in `src/screens/` is still owed one, from the handoff's own screen list.

Photography is placeholder by design until real assets exist, see
[ADR 0004](docs/adr/0004-placeholder-photography-until-real-assets-exist.md).
Do not hotlink stock photo URLs to make a screen look finished, extend
`ImageSlot`'s brief instead.

## Tests

```bash
npm run test         # once
npm run test:watch   # on change
npm run test:coverage
```

`src/core/` is held to 90% statement / 80% branch coverage by
[`jest.config.js`](jest.config.js), enforced in CI. Everything above `core/`
is typechecked and linted, and the whole app is bundled end-to-end by
`expo export` in CI, but is not unit tested: a wrong pace is a wrong training
plan, a missing `tabBarIcon` prop is a visual bug caught by eye.

New domain logic needs a test in the same file's `.test.ts` alongside it,
in `core/`'s existing style: `describe` per function, one `it` per behaviour
including the edge cases (zero, negative, boundary values).

## Writing

Short sentences, plain punctuation. Comments and ADRs explain _why_, not
_what_ the code already says through naming.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/), enforced by
commitlint on `commit-msg`. Scopes are limited to the layer names plus
`wizard`, `ci`, `build`, `docs` and `deps`. See
[`commitlint.config.js`](commitlint.config.js).

```
fix(core): clamp confidence at the 30% floor
feat(screens): add the calendrier tab to Planning
docs(adr): record why the plan is generated, not templated
```

`husky` runs `lint-staged` on `pre-commit`, so formatting and lint are sorted
out before a commit exists rather than during review.

## Decisions

If a change reverses something in [docs/adr/](docs/adr/), or picks an option
whose alternative looks better from the outside, add an ADR. Records are
immutable: supersede, do not edit.

## Releasing

1. Update `package.json`'s version.
2. Tag `vX.Y.Z` and push it.
3. CI builds both platforms with EAS Build (`preview` profile: an Android
   `.apk`, an iOS `.ipa`) and attaches them to a GitHub release. See
   [ADR 0005](docs/adr/0005-eas-build-for-release-artifacts.md).

This requires an `EXPO_TOKEN` secret (an Expo access token, see
[Expo's access token docs](https://docs.expo.dev/accounts/programmatic-access/))
under **Settings, Secrets and variables, Actions**. A release without it fails
with a clear message rather than silently producing nothing.

Store submission (EAS Submit, straight to TestFlight and the Play Store's
internal track) is wired into the same job but skipped until Apple and Google
credentials exist as secrets, since publishing to both stores is the project's
next phase, not this one. See ADR 0005 for exactly which secrets turn it on.
