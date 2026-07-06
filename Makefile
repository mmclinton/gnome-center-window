# SPDX-FileCopyrightText: 2025 mmc
# SPDX-License-Identifier: GPL-3.0-or-later

UUID = center-window@mmc
ZIP = $(UUID).shell-extension.zip

.PHONY: all dist install uninstall enable disable pot clean

all: dist

dist:
	gnome-extensions pack --force --extra-source=LICENSE --podir=po --out-dir=.

install: dist
	gnome-extensions install --force $(ZIP)
	@echo "Restart GNOME Shell (Wayland: log out and back in), then run 'make enable'."

uninstall:
	gnome-extensions uninstall $(UUID)

enable:
	gnome-extensions enable $(UUID)

disable:
	gnome-extensions disable $(UUID)

pot:
	xgettext --from-code=UTF-8 --add-comments \
		--package-name="Center Window Shortcut" \
		--output=po/$(UUID).pot extension.js prefs.js

clean:
	rm -f $(ZIP) $(UUID).zip schemas/gschemas.compiled
