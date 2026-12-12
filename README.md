<div align="center">

<img src="assets/versions/mayhem-1-21-11.webp" alt="Lychee Client banner" width="100%" />

# Lychee Client

**Minecraft Java Edition launcher for Windows x64 and Android.**

Launch Minecraft `1.8.9` through `26.4` with automatic Mojang Java runtime provisioning, isolated profiles, built-in performance mods, Skins &amp; Capes sync, and direct LycheeMC integration.

[![Website](https://img.shields.io/badge/Website-client.lycheemc.fun-E11D48?style=flat-square)](https://client.lycheemc.fun)
[![Release](https://img.shields.io/badge/Release-v1.3.1-171A23?style=flat-square)](https://github.com/Viraj0071/lychee-client/releases/latest)
[![OTA Content](https://img.shields.io/badge/OTA%20Content-2026.12.11.6-171A23?style=flat-square)](ota/manifest.json)
[![Platforms](https://img.shields.io/badge/Platforms-Windows%20x64%20%7C%20Android-171A23?style=flat-square)](#-downloads-v131)
[![LycheeMC](https://img.shields.io/badge/Server-play.lycheemc.fun-10B981?style=flat-square)](https://client.lycheemc.fun/#lycheemc)

[**Download Website**](https://client.lycheemc.fun) &middot; [**Latest Releases**](https://github.com/Viraj0071/lychee-client/releases/latest) &middot; [**Android Client**](https://github.com/Viraj0071/lychee-client-mobile) &middot; [**OTA Manifest**](ota/manifest.json)

</div>

---

## Key Capabilities

- **Automatic Java Provisioning**: Matches and downloads the required Mojang runtime (`Java 25` for `26.x`, `Java 21` for `1.21.x`, `Java 8` for `1.8.9`) into `%APPDATA%\.lycheeclient\runtime`.
- **Isolated Profile Directories**: Keeps `mods`, `config`, `saves`, and `shaderpacks` separate under `%APPDATA%\.lycheeclient\profiles\*` so modpacks never conflict.
- **Pre-Configured Optimization Stack**: Ships Fabric profiles with **Sodium**, **Lithium**, **FerriteCore**, **ImmediatelyFast**, **EntityCulling**, tuned G1GC flags, crash recovery, and 1-click Modrinth installs.
- **Skins, Capes &amp; Cosmetics Bridge**: Powered by [`ota/lychee-skins-bridge.jar`](ota/lychee-skins-bridge.jar) (`48,050 bytes`), supporting PNG uploads, username lookup, Classic/Slim arm toggles, Lychee capes, and 82+ cosmetics including the Amethyst Geode dual-hand aura across Microsoft and Offline accounts.
- **Official Network Integration**: Pins `play.lycheemc.fun` (**LycheeMC**) at the top of the Multiplayer list on both desktop and Android builds.

---

## Downloads (`v1.3.1`)

| Build | Platform | Size | Download | SHA-256 |
| :--- | :--- | :--- | :--- | :--- |
| **Lychee Client Setup.exe** | Windows 10/11 (x64) | `115.1 MB` | [Download Installer](https://github.com/Viraj0071/lychee-client/releases/latest/download/Lychee-Client-Setup.exe) | `0AC4760317A3B6C3F8D61829FB685BF39599DE30739DF8E5C090CD20FE63DE4A` |
| **Lychee Client.exe** | Windows 10/11 (x64) | `107.1 MB` | [Download Portable](https://github.com/Viraj0071/lychee-client/releases/latest/download/Lychee-Client-Portable.exe) | `8D3BA11E5AD2F99E24D241C69330D2C9DB66F2471B182FEFD84978AA3216FC92` |
| **Lychee-Client-Mobile.apk** | Android 5.0+ (Full) | Release | [Download APK](https://github.com/Viraj0071/lychee-client-mobile/releases/latest/download/Lychee-Client-Mobile.apk) | Published via [lychee-client-mobile](https://github.com/Viraj0071/lychee-client-mobile/releases/latest) |
| **Lychee-Client-Mobile-NoRuntime.apk** | Android 5.0+ (Lite) | Release | [Download Lite APK](https://github.com/Viraj0071/lychee-client-mobile/releases/latest/download/Lychee-Client-Mobile-NoRuntime.apk) | Published via [lychee-client-mobile](https://github.com/Viraj0071/lychee-client-mobile/releases/latest) |

Verify Windows builds locally with PowerShell:

```powershell
Get-FileHash ".\Lychee-Client-Setup.exe" -Algorithm SHA256
```

---

## Pre-Configured Minecraft Versions

| Generation | Profiles Included | Loader | Java Runtime |
| :--- | :--- | :--- | :--- |
| **26.x Drops** | `26.4`, `26.3`, `26.2`, `26.1.2` | Fabric `0.20.1` | Java 25 (`java-runtime-epsilon`) |
| **1.21.x SMP** | `1.21.11 (Fandom)`, `1.21.10`, `1.21.4`, `1.21.1` | Fabric `0.20.1` | Java 21 |
| **1.8.9 PvP** | `1.8.9-PvP` | Vanilla | Java 8 |

---

## Repository Structure

```text
.
├── index.html                  # Official download site (GitHub Pages root)
├── css/style.css               # Design tokens, responsive layouts, interactive states
├── js/main.js                  # Release resolver, launcher preview, version explorer, live status
├── assets/                     # Artwork banners, favicon, and white brand mark
├── ota/
│   ├── manifest.json           # Desktop & mobile OTA release metadata (schemaVersion 1)
│   └── lychee-skins-bridge.jar # In-game skins, capes, and cosmetics bridge
├── lychee-client-website/      # Mirror copy of static site files
└── CNAME                       # Custom domain: client.lycheemc.fun
```

---

## Deployment &amp; Releases

1. **Website (GitHub Pages)**: Served directly from `main` branch `/ (root)` to [client.lycheemc.fun](https://client.lycheemc.fun).
2. **Desktop Releases**: Upload `Lychee-Client-Setup.exe` and `Lychee-Client-Portable.exe` to [GitHub Releases](https://github.com/Viraj0071/lychee-client/releases); the site links to `releases/latest/download/` automatically.
3. **Android Releases**: Built via GitHub Actions in [Viraj0071/lychee-client-mobile](https://github.com/Viraj0071/lychee-client-mobile) (LGPLv3).

<details>
<summary>Disclaimer</summary>

Lychee Client is an independent launcher project. It is not an official Minecraft product, and is not approved by or associated with Mojang or Microsoft.

</details>
