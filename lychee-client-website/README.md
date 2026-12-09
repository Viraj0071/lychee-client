# Lychee Client — Official Download Website

Static download site for **Lychee Client** (`Windows x64`).

## Upload to GitHub (Drag-and-Drop)

1. Extract `Lychee-Client-Website-GitHub-Ready.zip`.
2. Create a GitHub repository (e.g. `lychee-client`) and upload all extracted files/folders (`index.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `README.md`) via **Add file -> Upload files** -> **Commit changes**.
3. Open **Settings -> Pages**, choose **Deploy from a branch** (`main` / `(root)`), and save.
4. Go to **Releases -> Create a new release** (`Tag: v1.0.0`), attach the two `.exe` files from `upload-ready/lychee-client-release-exes/`:
   - `Lychee-Client-Setup.exe`
   - `Lychee-Client-Portable.exe`
   and publish the release.

When opened on GitHub Pages (`*.github.io/<repo>/`), the download buttons automatically link to your repository's `releases/latest/download/` files. When opened locally (`localhost` / `file://`), they link directly to `downloads/`.
