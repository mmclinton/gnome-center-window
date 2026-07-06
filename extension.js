// SPDX-FileCopyrightText: 2025 mmc
// SPDX-License-Identifier: GPL-3.0-or-later

import Meta from 'gi://Meta';
import Shell from 'gi://Shell';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const KEY_NAME = 'center-hotkey';

export default class CenterWindowExtension extends Extension {
    enable() {
        this._settings = this.getSettings();

        Main.wm.addKeybinding(
            KEY_NAME,
            this._settings,
            Meta.KeyBindingFlags.IGNORE_AUTOREPEAT,
            Shell.ActionMode.NORMAL,
            () => this._onHotkey());
    }

    disable() {
        Main.wm.removeKeybinding(KEY_NAME);
        this._settings = null;
    }

    _onHotkey() {
        const win = global.display.get_focus_window();
        if (!win)
            return;

        const workArea = win.get_work_area_current_monitor();
        const frame = win.get_frame_rect();

        let x = frame.x;
        let y = frame.y;

        if (this._settings.get_boolean('center-horizontal'))
            x = workArea.x + Math.floor((workArea.width - frame.width) / 2);

        if (this._settings.get_boolean('center-vertical'))
            y = workArea.y + Math.floor((workArea.height - frame.height) / 2);

        win.move_frame(true, x, y);
    }
}
