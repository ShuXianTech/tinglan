# TingLan · a portable Windows music player that fits on a USB stick

<p align="center"><sub><b>English</b> · <a href="README.md">中文</a></sub></p>

<p align="center">
  <img src="docs/screenshots/en-01-home.jpg" alt="TingLan home screen in English" width="860">
</p>

<p align="center"><sub>The interface ships in Chinese and English. Switch it in Settings → Language; the choice is remembered.</sub></p>

A portable desktop music player for Windows: search, play, download, favorites, play history, full-screen lyrics, a floating desktop lyric window, 3D surround, and playlist import — unzip and run. It writes no registry keys, needs no administrator rights, and keeps favorites, history and settings inside the app folder's `data/`, so copying the folder carries all of your state with it.

<p align="center">
  <img src="docs/screenshots/en-02-settings.jpg" alt="Settings with the language switch" width="860">
</p>

<p align="center"><sub>Settings → Language sits at the top: one click switches the whole interface, and the choice survives restarts.</sub></p>

**Three things it takes seriously**

- **Floating desktop lyrics**: a separate always-on-top window at the bottom of the screen showing the current line, its translation and the next one. Track changes, pausing and offset tweaks sync across; closing the window does not quit the app.
- **Appearance that really changes**: 6 presets, 6 accent colors, UI scale, background ambience, corner radius, glass and motion switches — applied instantly and remembered.
- **Old-machine friendly**: runs on 64-bit Windows 7 SP1 through 11, no installer, no extra runtimes, no administrator prompt even with 360 security software installed.

## What's new in v1.13.21

- **A first-run note about sources.** With no endpoint configured, the first launch shows a one-time dialog explaining that TingLan ships with no source endpoints by design — it is a player shell, and a search only goes to endpoints you fill in yourself.
- **One click to the config.** "Open config file location" opens the `data/` folder where `sources.json` lives; dismiss it, or configure sources, and it never appears again.
- **Works without them.** Local files, imported playlists and lyrics all play normally — the dialog says so, so a fresh install doesn't look broken.
- **Repository side.** Source code is now under the standard MIT license (recognized by GitHub); historical release notes moved to `docs/releases/`.

## What's new in v1.13.20

- **Chinese + English interface.** Settings → Language at the top of the panel switches everything in one click and remembers the choice: sidebar, home, search, favorites, history, player bar, full-screen lyrics, every settings entry, the desktop lyric window, plus error dialogs and playback failure reasons.
- Changelog entries stay in Chinese in this build (114 historical releases are not translated line by line); the English UI says so in the line above the list.
- Repository also gains this English README.

**Current version: v1.13.21** (2026-12-25) · [Changelog](CHANGELOG.md)

## Download

Attached to the GitHub Release, permanent links only (no temporary share links):

- Release page: https://github.com/ShuXianTech/tinglan/releases/tag/v1.13.21
- Direct link: https://github.com/ShuXianTech/tinglan/releases/download/v1.13.21/tinglan-v1.13.21-clean.zip

| Item | Value |
| --- | --- |
| File name | `tinglan-v1.13.21-clean.zip` |
| Size | 85.9 MB (90,025,967 bytes) |
| SHA-256 | `86be76a1a56ca9543ae8bbc643755998bcc305e858a665f2a74c41d858585ebc` |
| Runtime | Electron, portable build |

Verify the download before running it:

```powershell
Get-FileHash .\tinglan-v1.13.21-clean.zip -Algorithm SHA256
```

## 30-second start

1. **Get it**: grab `tinglan-*-clean.zip` from the [latest release](https://github.com/ShuXianTech/tinglan/releases/latest).
2. **Unzip it**: extract to something like `D:\TingLan\`, not inside the archive window.
3. **Run it**: double-click `听澜.exe`. There is no code-signing certificate, so SmartScreen may warn once — choose "More info → Run anyway".
4. **Configure sources**: open `data\sources.json` in Notepad and fill the endpoints under `endpoints`. Without them the app still opens and plays local files; search shows "No source configured".

Inside the app: `F` for full-screen lyrics, `Esc` to leave, the close button at the top-left is always available. Favorites, history and resume positions live in `data\` next to the exe.

> **Unzipping to a non-system drive (D:, E:, …) is recommended.** A system-drive location still works — including single-partition machines with only C:. On first launch it asks once; pick "Continue anyway" and it runs from the bundled `data` folder, remembering that choice. In an unwritable location such as `C:\Program Files`, data falls back to `%LOCALAPPDATA%\听澜`.

## Switching the language

Open **Settings** (gear at the top-right) → the first section is **Language**. Choose `English` or `中文`. The switch is instant, applies to the whole interface including the desktop lyric window and system dialogs, and is stored in `data/settings.json` so both the UI and the main process agree after a restart.

If no choice has been made yet, the app follows your system locale: a Chinese system opens in Chinese, everything else opens in English.

## Source configuration fields

| Field | Purpose |
| --- | --- |
| `endpoints.searchA` | primary search endpoint |
| `endpoints.searchB` | fallback search endpoint |
| `endpoints.meting` / `metingAlt` | Meting-compatible endpoint (playlists, lyrics, audio), the first is preferred |
| `endpoints.extraA` / `extraB` | direct audio endpoints |
| `endpoints.outer` | external link template, `{id}` placeholder |
| `endpoints.feeApi` | VIP flag endpoint, `{ids}` placeholder, optional |
| `servers.a` / `servers.b` / `servers.c` | source identifiers required by the endpoint protocol (the `?server=` value for Meting-style APIs) |
| `labels` | display names for the three search slots (`a` / `b` / `c` / `all`) |

## Compatibility

- Windows 7 SP1 / 8 / 10 / 11, 64-bit.
- No administrator rights, no writes outside the app folder.
- A non-system drive is recommended; single-partition and C:-drive installs work, with a one-time risk prompt that is remembered.
- No macOS, Linux or mobile build. The Android version is a separate line.

## Limits

- The player ships no music library: results come from public endpoints, so playability depends on those endpoints at the time.
- No code signature, so SmartScreen warns once; verify the SHA-256 first if that matters to you.
- No data is uploaded. Deleting the program folder clears everything; in an unwritable folder, data moves to `%LOCALAPPDATA%\听澜`.

## FAQ

- **Double-click does nothing / SmartScreen blocks it** — there is no code-signing certificate. Choose "More info → Run anyway", after checking the SHA-256 above.
- **Search returns nothing** — the shipped `data/sources.json` is an empty template. Fill in your own endpoints; if they are filled and still empty, that endpoint is probably down, try another.
- **"TingLan is running from the system drive" on startup** — the app sits on C:. "Continue anyway" works and the prompt stops appearing; favorites, settings, cache and downloads are written into that folder, so a Windows reinstall wipes them. Move the folder to D:/E: to avoid the prompt entirely.
- **No sound** — check the system output device and that the file plays elsewhere first; the empty-config build can only play local files until endpoints are filled.
- **Does not start on Windows 7** — 64-bit Windows 7 SP1 or newer only; 32-bit and older systems are out of scope.
- **Reporting a bug** — include version, symptom and reproduction steps in a repository issue. Environment problems (missing endpoints, muted device, dead API) are not application defects.

## Repository layout

```
src/                    application layer: adapter, window shell, theme, desktop lyric window
config/                 sources.json template
docs/screenshots/       screenshots used by the READMEs
dist/                   build output, not tracked
```

The runnable build is distributed as a Release asset, not in the repository.

## Notice

A personal, non-commercial project. The repository contains only the application layer and documentation — no Electron runtime, no audio files, no library mirrors, no endpoint addresses or account data. See [LICENSE](LICENSE) for source licensing; the bundled Electron / Chromium keep their own licenses, shipped as `LICENSE` and `LICENSES.chromium.html` inside the package.

Search calls public third-party endpoints owned by their respective operators; if an endpoint dies, results are empty, which is expected behaviour. Rights holders can request removal of an endpoint through [COMPLIANCE.md](COMPLIANCE.md); it will be dropped in the next release.
