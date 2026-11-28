#!/usr/bin/env -S deno run --allow-sys --allow-env --allow-net=deno.land --allow-read --allow-write --allow-run

import { $ } from "../../mod.ts";
import { type InstallerMeta, pamkit } from "../_cli/pamkit.ts";

const dotAppPath = $.path.join($.$dirname(import.meta.url), pamkit.constants.appArtifactsDir);
await $.fs.ensureDir(dotAppPath);

const list = $.env.OS === "darwin" ? [] : [
	"apt-transport-https",
	"build-essential",
	"ca-certificates",
	"clang",
	"cmake",
	"file",
	// "gir1.2-gmenu-3.0",
	"git-lfs",
	"heif-gdk-pixbuf",
	"heif-thumbnailer",
	"libavif16",
	"libayatana-appindicator3-dev",
	"libevent-2.1-7t64",
	"libgtk-3-dev",
	"libgtksourceview-3.0-dev",
	"libheif1:amd64",
	"libmanette-0.2-0",
	"libnss3-tools",
	"librust-alsa-sys-dev",
	"librsvg2-dev",
	"libsecret-tools",
	"libssl-dev",
	// "libwebkit2gtk-4.0-dev",
	"libwebkit2gtk-4.1-dev",
	"lsb-release",
	"lld",
	"openssh-server",
	"nsis",
	// "qemu-system",
	// "qemu",
	// "qemu-utils",
	"squashfs-tools",
	// "xdg-desktop-portal-gnome",
	"waypipe",
	"wl-clipboard",
	"wtype",
];
if ($.env.OS /* TODO: refactor to os helpers */ === "darwin") {
	if (list.length) {
		await $`brew install ${list}`.env({ HOMEBREW_NO_ANALYTICS: "1" });
	}
} else {
	await $`sudo apt install -y ${list}`;
}

const meta: InstallerMeta = {
	name: $.$dirname(import.meta.url, true),
	path: $.$dirname(import.meta.url),
	type: "installed-managed",
	version: "",
	lastCheck: Date.now(),
};
const metaManifestPath = $.path.join(dotAppPath, pamkit.constants.metaManifestName);

await Deno.writeTextFile(metaManifestPath, JSON.stringify(meta, null, 2));
