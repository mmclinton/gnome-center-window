// SPDX-FileCopyrightText: 2025 mmc
// SPDX-License-Identifier: GPL-3.0-or-later

import Adw from 'gi://Adw';
import Gdk from 'gi://Gdk';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {ExtensionPreferences, gettext as _} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class CenterWindowPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({title: _('Centering Options')});

        const hotkeyRow = new Adw.ActionRow({
            title: _('Keyboard Shortcut'),
            subtitle: _('Press to set a custom hotkey'),
        });
        const hotkeyButton = new Gtk.Button({
            label: this._getHotkeyLabel(settings),
            valign: Gtk.Align.CENTER,
        });
        hotkeyButton.connect('clicked', () => {
            this._showHotkeyDialog(settings, window, hotkeyButton);
        });
        hotkeyRow.add_suffix(hotkeyButton);
        hotkeyRow.activatable_widget = hotkeyButton;
        group.add(hotkeyRow);

        const horizontalRow = new Adw.ActionRow({title: _('Center Horizontally')});
        const horizontalToggle = new Gtk.Switch({valign: Gtk.Align.CENTER});
        settings.bind('center-horizontal', horizontalToggle, 'active', Gio.SettingsBindFlags.DEFAULT);
        horizontalRow.add_suffix(horizontalToggle);
        horizontalRow.activatable_widget = horizontalToggle;
        group.add(horizontalRow);

        const verticalRow = new Adw.ActionRow({title: _('Center Vertically')});
        const verticalToggle = new Gtk.Switch({valign: Gtk.Align.CENTER});
        settings.bind('center-vertical', verticalToggle, 'active', Gio.SettingsBindFlags.DEFAULT);
        verticalRow.add_suffix(verticalToggle);
        verticalRow.activatable_widget = verticalToggle;
        group.add(verticalRow);

        page.add(group);
        window.add(page);

        window.search_enabled = true;
    }

    _getHotkeyLabel(settings) {
        const [hotkey] = settings.get_strv('center-hotkey');
        if (hotkey) {
            const [ok, keyval, mods] = Gtk.accelerator_parse(hotkey);
            if (ok)
                return Gtk.accelerator_get_label(keyval, mods);
        }
        return _('Not set');
    }

    _showHotkeyDialog(settings, parent, button) {
        const dialog = new Adw.AlertDialog({
            heading: _('Set Keyboard Shortcut'),
            body: _('Press a key combination, or Escape to cancel'),
        });
        dialog.add_response('cancel', _('Cancel'));
        dialog.add_response('clear', _('Clear'));
        dialog.set_response_appearance('clear', Adw.ResponseAppearance.DESTRUCTIVE);
        dialog.set_close_response('cancel');

        const controller = new Gtk.EventControllerKey({
            propagation_phase: Gtk.PropagationPhase.CAPTURE,
        });
        controller.connect('key-pressed', (_ctrl, keyval, _keycode, state) => {
            const mask = state & Gtk.accelerator_get_default_mod_mask();

            if (keyval === Gdk.KEY_Escape) {
                dialog.close();
                return Gdk.EVENT_STOP;
            }

            if (mask === 0 || !Gtk.accelerator_valid(keyval, mask))
                return Gdk.EVENT_PROPAGATE;

            settings.set_strv('center-hotkey', [Gtk.accelerator_name(keyval, mask)]);
            button.set_label(Gtk.accelerator_get_label(keyval, mask));
            dialog.close();
            return Gdk.EVENT_STOP;
        });
        dialog.add_controller(controller);

        dialog.connect('response', (_dialog, response) => {
            if (response === 'clear') {
                settings.set_strv('center-hotkey', []);
                button.set_label(_('Not set'));
            }
        });

        dialog.present(parent);
    }
}
