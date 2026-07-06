# SPDX-FileCopyrightText: 2025 mmc
# SPDX-License-Identifier: GPL-3.0-or-later
{
  description = "Dev shell for the Center Window Shortcut GNOME extension";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems
        (system: f nixpkgs.legacyPackages.${system});
    in {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            glib.dev     # glib-compile-schemas
            gnome-shell  # gnome-extensions CLI
            gettext      # xgettext for make pot
            gnumake
          ];
        };
      });
    };
}
