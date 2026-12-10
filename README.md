# Lychee Client — Official Download Website

Static download site for **Lychee Client** (`Windows x64` & `Android APK`).

## Upload Website to GitHub (Drag-and-Drop)

1. Extract `Lychee-Client-Website-GitHub-Ready.zip`.
2. Open your `Viraj0071/lychee-client` repository on GitHub and upload all extracted files/folders (`index.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `README.md`) via **Add file -> Upload files** -> **Commit changes**.
3. Open **Settings -> Pages**, choose **Deploy from a branch** (`main` / `(root)`), and save.
4. Go to **Releases -> Create a new release** (`Tag: v1.0.0`), attach the two `.exe` files from `upload-ready/lychee-client-release-exes/`:
   - `Lychee-Client-Setup.exe`
   - `Lychee-Client-Portable.exe`
   and publish the release.

## Building & Publishing the Android APK (`lychee-client-mobile`)
The Android app lives in the `lychee-client-mobile/` folder (and uses Git submodules, so push it via `git push` instead of web drag-and-drop):
1. Create a new public GitHub repository named `lychee-client-mobile` under `Viraj0071` (LGPLv3 open-source requirement).
2. From `lychee-client-mobile/`, push to GitHub (`git push -u origin main`).
3. GitHub Actions automatically builds `Lychee-Client-Mobile.apk` and `Lychee-Client-Mobile-NoRuntime.apk` and publishes them to `Viraj0071/lychee-client-mobile` Releases, which the Android download buttons on this website link to automatically.
