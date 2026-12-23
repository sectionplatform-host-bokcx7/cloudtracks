# Cloud Tracks Android app

An Android build of the Cloud Tracks PWA at https://cloudtracks.onrender.com/.

It is a small WebView shell, not a browser tab: the site is bundled inside the
APK so the app opens instantly and works with no connection, and when the phone
is online it loads the live site and switches to it once it has loaded. There is
no URL bar, no Chrome dependency, and no Play Store listing; it installs by
sideloading.

- Package: `com.mohamed.cloudtracks`
- Name shown on the phone: Cloud Tracks
- Needs Android 7.0 or newer (minSdk 24), targets Android 14 (targetSdk 34)
- Icon: taken from the site's `maskable-512.png` at build time

## Build

Requirements: JDK 17 or newer, `curl`, `unzip`, `python3`.
The Android SDK is downloaded automatically on the first run:
**build-tools 34.0.0** and **platform android-34** (command-line tools
`commandlinetools-linux-11076708`). Set `ANDROID_HOME` to reuse an SDK you
already have.

```sh
cd android
bash build.sh
```

The script is stored without the executable bit, so run it with `bash` (or `chmod +x build.sh` once).
It writes `build/CloudTracks.apk`. The offline copy of the site is fetched from
https://cloudtracks.onrender.com/ during the build, so a fresh build always
bundles the current site. Point it elsewhere with `SITE=https://... ./build.sh`.

Without a signing key the output is an unsigned APK, which Android will not
install.

## Signing

**The signing keystore is not in this repository.** It is held separately, with
the owner of the app.

Android identifies an app by its package name plus its signing certificate. Two
APKs signed with different keys are two different apps: a build signed with any
other key cannot be installed over the existing app, and its users lose their
saved state. It has to be uninstalled first, and it will never receive updates
as the existing app.

So a build from this repository without the Cloud Tracks keystore can only
produce a new app under a different signature. To build a version that installs
over the current app, supply the keystore and raise `android:versionCode` in
`AndroidManifest.xml`:

```sh
KEYSTORE=/path/to/cloudtracks-signing.jks KEYSTORE_PASS=... bash build.sh
```

`KEY_ALIAS` defaults to `cloudtracks`.

## Layout

```
AndroidManifest.xml              package, version, permissions, launcher activity
build.sh                         fetches the site, builds and optionally signs
java/.../MainActivity.java       the WebView shell
res/values/all.xml               app name, colors, theme
res/mipmap-anydpi-v26/           adaptive icon (Android 8+)
```

The site files and the icon PNGs are generated into `build/` and are not
committed.
