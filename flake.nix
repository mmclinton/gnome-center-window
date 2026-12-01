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
      packages = forAllSystems (pkgs: {
        # The static analyzer extensions.gnome.org asks uploaders to run.
        shexli = pkgs.python3Packages.buildPythonApplication rec {
          pname = "shexli";
          version = "0.2.1";
          pyproject = true;

          src = pkgs.fetchPypi {
            inherit pname version;
            hash = "sha256-2T3kvHDWnWVfsHzwN2CNIwqEjRZTWRRI8fGZ5ygswuw=";
          };

          build-system = [ pkgs.python3Packages.setuptools ];
          dependencies = with pkgs.python3Packages; [
            tree-sitter
            tree-sitter-javascript
          ];
          # The PyPI sdist ships tests/test_smoke.py without its tests/data fixtures.
          doCheck = false;
          pythonImportsCheck = [ "shexli" ];

          meta = {
            description = "Static analyzer for GNOME Shell extension reviews";
            homepage = "https://pypi.org/project/shexli/";
            license = pkgs.lib.licenses.agpl3Plus;
            mainProgram = "shexli";
          };
        };
      });

      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            glib.dev     # glib-compile-schemas
            gnome-shell  # gnome-extensions CLI
            gettext      # xgettext for make pot
            gnumake
            self.packages.${pkgs.stdenv.hostPlatform.system}.shexli
          ];
        };
      });
    };
}
