import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';
import Gdk from 'gi://Gdk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class CenterWindowPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({ title: 'Centering Options' });

        const hotkeyRow = new Adw.ActionRow({
            title: 'Keyboard Shortcut',
            subtitle: 'Press to set a custom hotkey'
        });

        const hotkeyButton = new Gtk.Button({
            label: this._getHotkeyLabel(),
            valign: Gtk.Align.CENTER,
        });

        hotkeyButton.connect('clicked', () => {
            this._showHotkeyDialog(window, hotkeyButton);
        });

        hotkeyRow.add_suffix(hotkeyButton);
        hotkeyRow.activatable_widget = hotkeyButton;
        group.add(hotkeyRow);

        const horizontalRow = new Adw.ActionRow({ title: 'Center Horizontally' });
        const horizontalToggle = new Gtk.Switch({
            active: this.getSettings().get_boolean('center-horizontal'),
            valign: Gtk.Align.CENTER,
        });
        this.getSettings().bind('center-horizontal', horizontalToggle, 'active', Gio.SettingsBindFlags.DEFAULT);
        horizontalRow.add_suffix(horizontalToggle);
        horizontalRow.activatable_widget = horizontalToggle;
        group.add(horizontalRow);

        const verticalRow = new Adw.ActionRow({ title: 'Center Vertically' });
        const verticalToggle = new Gtk.Switch({
            active: this.getSettings().get_boolean('center-vertical'),
            valign: Gtk.Align.CENTER,
        });
        this.getSettings().bind('center-vertical', verticalToggle, 'active', Gio.SettingsBindFlags.DEFAULT);
        verticalRow.add_suffix(verticalToggle);
        verticalRow.activatable_widget = verticalToggle;
        group.add(verticalRow);

        page.add(group);
        window.add(page);

        window.search_enabled = true;
    }

    _getHotkeyLabel() {
        const hotkey = this.getSettings().get_strv('center-hotkey');
        if (hotkey && hotkey.length > 0 && hotkey[0]) {
            return hotkey[0];
        }
        return 'Not set';
    }

    _showHotkeyDialog(parent, button) {
        const dialog = new Gtk.MessageDialog({
            transient_for: parent,
            modal: true,
            buttons: Gtk.ButtonsType.CANCEL,
            message_type: Gtk.MessageType.INFO,
            text: 'Set Keyboard Shortcut',
            secondary_text: 'Press any key combination, or Escape to cancel',
        });

        dialog.add_button('Clear', Gtk.ResponseType.REJECT);

        const content = dialog.get_content_area();
        const eventController = new Gtk.EventControllerKey();

        eventController.connect('key-pressed', (controller, keyval, keycode, state) => {
            let mask = state & Gtk.accelerator_get_default_mod_mask();

            if (Gdk.keyval_name(keyval) === 'Shift_L' ||
                Gdk.keyval_name(keyval) === 'Shift_R' ||
                Gdk.keyval_name(keyval) === 'Control_L' ||
                Gdk.keyval_name(keyval) === 'Control_R' ||
                Gdk.keyval_name(keyval) === 'Alt_L' ||
                Gdk.keyval_name(keyval) === 'Alt_R' ||
                Gdk.keyval_name(keyval) === 'Super_L' ||
                Gdk.keyval_name(keyval) === 'Super_R' ||
                Gdk.keyval_name(keyval) === 'Meta_L' ||
                Gdk.keyval_name(keyval) === 'Meta_R') {
                return Gdk.EVENT_PROPAGATE;
            }

            if (keyval === Gdk.KEY_Escape) {
                dialog.response(Gtk.ResponseType.CANCEL);
                return Gdk.EVENT_STOP;
            }

            if (mask === 0) {
                return Gdk.EVENT_PROPAGATE;
            }

            const binding = Gtk.accelerator_name(keyval, mask);
            this.getSettings().set_strv('center-hotkey', [binding]);
            button.set_label(binding);
            dialog.response(Gtk.ResponseType.OK);
            return Gdk.EVENT_STOP;
        });

        dialog.add_controller(eventController);

        dialog.connect('response', (dialog, response) => {
            if (response === Gtk.ResponseType.REJECT) {
                this.getSettings().set_strv('center-hotkey', ['']);
                button.set_label('Not set');
            }
            dialog.destroy();
        });

        dialog.show();
    }
}
