<div align="center">
  <img src="docs/assets/icon.png" alt="EvenPace logo" width="128" height="128">
  <h1>EvenPace</h1>
  <p><strong>A personalised training plan for the pace you're chasing, sport after sport.</strong></p>
  <p>
    A mobile app (iOS + Android, Expo/React Native) that turns a race, a
    target time and a start date into a week-by-week training plan, with a
    pace attached to every session. V1 covers running; the domain model is
    built to grow into open-water swimming, cycling and triathlon without a
    rewrite.
  </p>
</div>

<p align="center">
  <a href="https://github.com/mpek29/evenpace/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/mpek29/evenpace?style=flat-square&label=release&color=ff6e14"></a>
  <a href="https://github.com/mpek29/evenpace/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/mpek29/evenpace/ci.yml?branch=main&style=flat-square&label=CI"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/mpek29/evenpace?style=flat-square&color=6b7280"></a>
  <img alt="Platforms" src="https://img.shields.io/badge/iOS%20%7C%20Android-Expo%20SDK%2057-5865F2?style=flat-square">
  <img alt="Language" src="https://img.shields.io/badge/UI%20language-fran%C3%A7ais-10a37f?style=flat-square">
</p>

<p align="center">
  <a href="https://github.com/mpek29/evenpace/releases/latest"><strong>Download</strong></a>
  ·
  <a href="#install">Install</a>
  ·
  <a href="docs/architecture.md">Architecture</a>
  ·
  <a href="docs/adr/">Decisions</a>
  ·
  <a href="CONTRIBUTING.md">Contributing</a>
  ·
  <a href="https://github.com/mpek29/evenpace/issues">Issues</a>
</p>

<p align="center">
  <img src="docs/assets/screenshot-splash.png" alt="Splash screen with the EvenPace wordmark" width="200">
  <img src="docs/assets/screenshot-home.png" alt="Home screen showing today's training session, pace, distance and duration" width="200">
  <img src="docs/assets/screenshot-planning.png" alt="Planning screen showing a generated plan split into évaluation and développement phases" width="200">
</p>

## What it does

| The wizard asks for                            | The plan generator returns                                             |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| A race distance and (optionally) a target time | A pace for every session, derived from that target or from VMA         |
| A start date and a race date                   | Weeks split into évaluation / développement / allure spécifique phases |
| A current VMA and a fitness level              | A confidence score, docked for a plan shorter than the distance needs  |
| The days you'd rather train on                 | Sessions scheduled only on those days, every week of the plan          |

Nothing here is templated from a library of pre-written plans. Two runners
with the same four inputs get the same plan; change the target time and every
`allure spécifique` session's pace recomputes, because it reads from the
plan's own target pace rather than a value copied at generation time. See
[ADR 0006](docs/adr/0006-generate-the-plan-dont-template-it.md).

## Install

Take the file for your platform from the
[latest release](https://github.com/mpek29/evenpace/releases/latest).

| Platform | File   | Steps                                                                                                 |
| -------- | ------ | ----------------------------------------------------------------------------------------------------- |
| Android  | `.apk` | Download it on the device and open it (allow installs from this source if asked)                      |
| iOS      | `.ipa` | Needs your device registered with the Apple Developer account the build was signed against; see below |

EvenPace is not yet published on the App Store or Play Store; store
submission is wired into the release pipeline but deliberately switched off
until publishing is the current phase of work, not a future one. See
[ADR 0005](docs/adr/0005-eas-build-for-release-artifacts.md) for exactly why,
and [CONTRIBUTING.md](CONTRIBUTING.md#releasing) for how a release is cut.

## How it works

The design handoff fixes what every screen looks like. What it does not fix
is what happens once a runner's inputs don't match one of the screenshots, so
the app is built around one small, pure, thoroughly-tested domain layer
(`src/core/`) that every screen reads from and none of them duplicate:

| Topic             | Approach                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Pace and VMA math | `src/core/pace.ts`, `src/core/vma.ts`, plain functions, no React                                                                     |
| Plan generation   | `src/core/plan/generate-plan.ts`, deterministic, four inputs in, a full plan out                                                     |
| Confidence score  | Computed from distance vs. plan length, not a hardcoded 100%; see [ADR 0007](docs/adr/0007-confidence-is-computed-not-decorative.md) |
| Dependencies      | Point inward only: `navigation → screens → state/ui/data → core/design/icons/platform`, enforced by ESLint                           |
| Photography       | Placeholder by design until real assets exist; see [ADR 0004](docs/adr/0004-placeholder-photography-until-real-assets-exist.md)      |

The full picture is in [docs/architecture.md](docs/architecture.md).

## Development

```bash
npm ci
npm run start           # Expo dev server, scan the QR with Expo Go
npm run verify           # format, lint, types, tests: what CI runs
```

### Running on a physical device from WSL

Expo Go on a phone can't reach WSL2's isolated network directly. Three fixes, in order of preference:

**1. Mirrored networking** — permanent, one-time WSL restart. Add to `%UserProfile%\.wslconfig` on Windows:

```ini
[wsl2]
networkingMode=mirrored
```

From Windows PowerShell (not inside WSL): `wsl --shutdown`, then reopen your WSL terminal. `npm run start` then just works.

**2. Port proxy** — immediate, no restart, but WSL2's IP changes on every restart so this needs re-running each session. From an **elevated** PowerShell on Windows:

```powershell
$wslIp = (wsl hostname -I).Trim().Split(' ')[0]
$lanIp = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias 'Wi-Fi').IPAddress  # adjust alias if not Wi-Fi
netsh interface portproxy delete v4tov4 listenport=8081 listenaddress=0.0.0.0 2>$null
netsh interface portproxy add v4tov4 listenport=8081 listenaddress=0.0.0.0 connectport=8081 connectaddress=$wslIp
New-NetFirewallRule -DisplayName "WSL Expo Metro 8081" -Direction Inbound -LocalPort 8081 -Protocol TCP -Action Allow -ErrorAction SilentlyContinue
Write-Host "Phone connects to: $lanIp"
```

Then, inside WSL, point Expo at that LAN IP before starting it:

```bash
REACT_NATIVE_PACKAGER_HOSTNAME=<the LAN IP printed above> npx expo start
```

On the phone, open Expo Go → "Enter URL manually" → `exp://<that same LAN IP>:8081`.

**3. Tunnel** — `npx expo start --tunnel`. Needs a free ngrok account and `ngrok config add-authtoken ...` first; ngrok no longer offers anonymous tunnels.

### If the dev server crashes or Expo Go shows a stale-file error

Usually means `node_modules` was read while it was still being written (e.g. a second `npm install` ran while a dev server was up), or two Metro bundlers competed for very little RAM. From WSL:

```bash
pkill -f "expo start"       # stop every running dev server
rm -rf node_modules
npm ci                       # clean, reproducible install from package-lock.json
REACT_NATIVE_PACKAGER_HOSTNAME=<your LAN IP, see above> npx expo start --clear
```

If the phone reports "Project is incompatible with this version of Expo Go", that's unrelated: update the Expo Go app itself from the Play Store / App Store, since it only supports the current Expo SDK.

| Command                 | What it does                                                        |
| ----------------------- | ------------------------------------------------------------------- |
| `npm run typecheck`     | `tsc --noEmit`                                                      |
| `npm run lint`          | ESLint, including the inward-only dependency rules                  |
| `npm run test`          | Runs the `src/core/` test suite under Jest                          |
| `npm run test:coverage` | Same, with the 90%/80% `core/` coverage floor enforced              |
| `npm run prebuild`      | Generates native `ios/`/`android/` projects locally, if ever needed |

## CI/CD

Two workflows, [modelled on lbc-prix-m2's](https://github.com/mpek29/lbc-prix-m2/tree/main/.github/workflows):

- **[`ci.yml`](.github/workflows/ci.yml)**, on every push and pull request:
  format check, lint, typecheck, `core/` tests with coverage, and an
  `expo export` for both platforms as an end-to-end bundle check.
- **[`release.yml`](.github/workflows/release.yml)**, on every `v*` tag:
  builds an Android `.apk` and an iOS `.ipa` with EAS Build and attaches them
  to a GitHub release, then submits to TestFlight / the Play Store's internal
  track if (and only if) store credentials are configured. See
  [ADR 0005](docs/adr/0005-eas-build-for-release-artifacts.md).

## License

MIT, see [LICENSE](LICENSE).
