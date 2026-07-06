import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import Meta from 'gi://Meta';
import Shell from 'gi://Shell';
import GLib from 'gi://GLib';

const SCHEMA_ID = 'org.gnome.shell.extensions.centerwindow';
const KEY_NAME = 'center-hotkey';

export default class CenterWindowExtension extends Extension {
  constructor() {
    super(...arguments);
    this._settings = null;
    this._onHotkey = this._onHotkey.bind(this);
  }

  enable() {
    this._settings = this.getSettings ? this.getSettings() : null;

    if (!this._settings) {
      log(`${this.metadata.uuid}: could not get settings object`);
      return;
    }

    try {
      Main.wm.addKeybinding(
        KEY_NAME,
        this._settings,
        Meta.KeyBindingFlags.IGNORE_AUTOREPEAT,
        Shell.ActionMode.NORMAL,
        this._onHotkey
      );
    } catch (e) {
      log(`${this.metadata.uuid}: addKeybinding failed: ${e}`);
    }
  }

  disable() {
    try {
      Main.wm.removeKeybinding(KEY_NAME);
    } catch (e) {
      log(`${this.metadata.uuid}: removeKeybinding failed: ${e}`);
    }
    this._settings = null;
  }

  _onHotkey() {
    const win = global.display.get_focus_window();
    if (!win) return;

    const workArea = win.get_work_area_current_monitor();
    const rect = win.get_frame_rect();

    const centerHorizontal = this._settings.get_boolean('center-horizontal');
    const centerVertical = this._settings.get_boolean('center-vertical');

    let targetX = rect.x;
    let targetY = rect.y;

    if (centerHorizontal) {
      targetX = workArea.x + Math.floor((workArea.width - rect.width) / 2);
    }

    if (centerVertical) {
      targetY = workArea.y + Math.floor((workArea.height - rect.height) / 2);
    }

    try {
      win.move_frame(true, targetX, targetY);
    } catch (e) {
      log(`${this.metadata.uuid}: move_frame failed: ${e}`);
    }
  }
}