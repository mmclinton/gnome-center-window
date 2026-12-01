# Center Window Shortcut GNOME Extension

A simple GNOME Shell extension that adds a configurable keyboard shortcut (default: `Alt+Shift+C`) to center the active window on its current monitor. The window is repositioned horizontally, vertically, or both, without resizing it. This is particularly useful for users who need to quickly align windows for better workspace organization.

## Icon

![Center Window Shortcut icon](screenshots/icon.png)

This is the icon used on the extension's [extensions.gnome.org page](https://extensions.gnome.org/extension/10355/center-window-shortcut/).

## Features

- Centers the active window horizontally and/or vertically on its monitor.
- Configurable options to enable/disable horizontal and vertical centering independently via the extension's preferences.
- Customizable hotkey (default: `Alt+Shift+C`) changeable through the extension preferences.
- Supports multi-monitor setups by centering on the window's current monitor.
- No resizing of the window—only repositioning.
- Lightweight with no additional dependencies beyond standard GNOME Shell libraries.
- Compatible with GNOME Shell versions: 48, 49, 50, 51.

## Installation

### From GNOME Extensions Website (Recommended)

1. Visit the extension's page on [extensions.gnome.org](https://extensions.gnome.org/extension/10355/center-window-shortcut/).
2. Click the toggle switch to install the extension.
3. If prompted, install the browser extension for your web browser to enable one-click installations.

Once installed, the extension is enabled automatically — no shell restart required.

### From Source (For Developers or Manual Installation)

#### Dependencies

- `make`
- GNOME Shell (versions 48-51), which ships the `gnome-extensions` CLI used for packing and installing.
- On NixOS, `nix develop` provides the full toolchain (`gnome-extensions`, `glib-compile-schemas`, `xgettext`, `make`).

No additional Python, Node.js, or external packages are required.

#### Using Make (Recommended)

1. Clone the repository:
   ```
   git clone https://github.com/mmclinton/gnome-center-window.git
   cd gnome-center-window
   ```

2. Install the extension:
   ```
   make install
   ```

3. Restart GNOME Shell to load the extension:
   - GNOME 50 and later are Wayland-only: log out and log back in.
   - On GNOME 48/49 X11 sessions, `Alt+F2`, type `r`, Enter also works.

4. Enable the extension:
   ```
   make enable
   ```

**Additional Makefile targets:**
- `make uninstall` - Remove the extension
- `make disable` - Disable the extension without removing it
- `make dist` - Package the extension with `gnome-extensions pack` (produces `center-window@mmc.shell-extension.zip`)
- `make pot` - Regenerate the translation template after changing UI strings
- `make clean` - Remove build artifacts

#### Manual Installation

1. Clone the repository:
   ```
   git clone https://github.com/mmclinton/gnome-center-window.git
   cd gnome-center-window
   ```

2. Build the package:
   ```
   make dist
   ```

3. Install it (schemas are compiled automatically):
   ```
   gnome-extensions install --force center-window@mmc.shell-extension.zip
   ```

4. Restart GNOME Shell to load the extension:
   - GNOME 50 and later are Wayland-only: log out and log back in.
   - On GNOME 48/49 X11 sessions, `Alt+F2`, type `r`, Enter also works.

5. Enable the extension:
   - Via command line: `gnome-extensions enable center-window@mmc`
   - Or use the GNOME Extensions app.

### Quick Install Script (From Cloned Repo)

```bash
git clone https://github.com/mmclinton/gnome-center-window.git
cd gnome-center-window
make install
# restart GNOME Shell (log out and back in), then:
make enable
```

## Usage

1. Focus on the window you want to center.
2. Press the configured hotkey (default: `Alt+Shift+C`).
3. The window will move to the center of its current monitor based on your preferences (horizontal, vertical, or both).

## Configuration

Open the GNOME Extensions app, find "Center Window Shortcut," and click the settings gear icon to access the preferences. You can configure the following options:

### Keyboard Shortcut
- **Default**: `Alt+Shift+C`
- **How to Change**: Click the button showing the current shortcut in the preferences window. A dialog will appear prompting you to press your desired key combination.
  - Press any key combination with at least one modifier key (Ctrl, Alt, Shift, or Super/Meta)
  - Press Escape to cancel without making changes
  - Click "Clear" to remove the shortcut entirely
  - The shortcut is applied immediately—no restart required

### Centering Behavior
- **Center Horizontally**: Toggle to enable/disable horizontal centering (enabled by default)
- **Center Vertically**: Toggle to enable/disable vertical centering (enabled by default)

**Note**: You need at least one centering option enabled for the extension to have any effect.

## Troubleshooting

- **Extension Not Loading**: Check GNOME Shell logs with `journalctl /usr/bin/gnome-shell -f`. Look for errors related to `center-window@mmc`.
- **Hotkey Not Working**: Ensure no conflicts in GNOME's Keyboard Shortcuts settings. Reassign if needed.
- **Multi-Monitor Problems**: The extension uses the window's current monitor—ensure the focus is on the correct window.
- **Compatibility**: If using a GNOME version outside 48-51, the extension may not work. Check for updates on [extensions.gnome.org](https://extensions.gnome.org/extension/10355/center-window-shortcut/) or the GitHub repository.
- For other issues, open an issue on the [GitHub repository](https://github.com/mmclinton/gnome-center-window/issues).

## Development

- The extension is written in JavaScript using GNOME's Extension API.
- On NixOS, enter the dev shell with `nix develop` to get the full toolchain.
- After changing UI strings, regenerate the translation template with `make pot`.
- Key files:
  - `extension.js`: Core logic for enabling/disabling and handling the hotkey.
  - `prefs.js`: Preferences UI for toggling centering options.
  - `schemas/org.gnome.shell.extensions.centerwindow.gschema.xml`: GSettings schema for hotkey and options.
  - `metadata.json`: Extension metadata, including supported shell versions.
  - `po/`: Translation template and future community translations.

Contributions are welcome! Fork the repo, make changes, and submit a pull request.

## License

This extension is licensed under the GNU General Public License, version 3 or (at your option) any later version (GPL-3.0-or-later). See the [LICENSE](LICENSE) file for the full GPLv3 text.

Copyright (c) 2025 mmc.
