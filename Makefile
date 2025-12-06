UUID = center-window@mmc
INSTALL_DIR = $(HOME)/.local/share/gnome-shell/extensions/$(UUID)
SCHEMAS_DIR = $(INSTALL_DIR)/schemas

EXTENSION_FILES = extension.js prefs.js metadata.json LICENSE README.md
SCHEMA_FILES = schemas/org.gnome.shell.extensions.centerwindow.gschema.xml

.PHONY: all install uninstall clean dist enable disable

all:
	@echo "Use 'make install' to install the extension"
	@echo "Use 'make uninstall' to remove the extension"
	@echo "Use 'make dist' to create a distribution package"

install:
	@echo "Installing extension to $(INSTALL_DIR)..."
	@mkdir -p $(INSTALL_DIR)
	@mkdir -p $(SCHEMAS_DIR)
	@cp $(EXTENSION_FILES) $(INSTALL_DIR)/
	@cp $(SCHEMA_FILES) $(SCHEMAS_DIR)/
	@echo "Compiling GSettings schema..."
	@glib-compile-schemas $(SCHEMAS_DIR)
	@echo "Installation complete!"
	@echo ""
	@echo "IMPORTANT: You must restart GNOME Shell before enabling the extension:"
	@echo "  - X11: Press Alt+F2, type 'r', press Enter"
	@echo "  - Wayland: Log out and log back in"
	@echo ""
	@echo "After restarting GNOME Shell, run 'make enable' to enable the extension."

uninstall:
	@echo "Uninstalling extension from $(INSTALL_DIR)..."
	@rm -rf $(INSTALL_DIR)
	@echo "Uninstallation complete!"
	@echo ""
	@echo "NOTE: The extension will remain active until you restart GNOME Shell:"
	@echo "  - X11: Press Alt+F2, type 'r', press Enter"
	@echo "  - Wayland: Log out and log back in"

enable:
	@echo "Enabling extension..."
	@if gnome-extensions list | grep -q "$(UUID)"; then \
		gnome-extensions enable $(UUID); \
		echo "Extension enabled!"; \
	else \
		echo "ERROR: Extension not found by GNOME Shell."; \
		echo "Please restart GNOME Shell first:"; \
		echo "  - X11: Press Alt+F2, type 'r', press Enter"; \
		echo "  - Wayland: Log out and log back in"; \
		exit 1; \
	fi

disable:
	@echo "Disabling extension..."
	@gnome-extensions disable $(UUID)
	@echo "Extension disabled!"

clean:
	@echo "Cleaning build artifacts..."
	@rm -f $(UUID).zip
	@rm -f schemas/gschemas.compiled
	@echo "Clean complete!"
	@echo ""
	@echo "NOTE: If the extension is installed, it will remain active until you restart GNOME Shell:"
	@echo "  - X11: Press Alt+F2, type 'r', press Enter"
	@echo "  - Wayland: Log out and log back in"

dist: clean
	@echo "Creating distribution package..."
	@mkdir -p build/$(UUID)
	@mkdir -p build/$(UUID)/schemas
	@cp $(EXTENSION_FILES) build/$(UUID)/
	@cp $(SCHEMA_FILES) build/$(UUID)/schemas/
	@cd build/$(UUID)/schemas && glib-compile-schemas .
	@cd build && zip -r ../$(UUID).zip $(UUID)
	@rm -rf build
	@echo "Distribution package created: $(UUID).zip"
