# Wickgate

A checkpoint at the bottom of the world. Made by **Tikbo**.

Wickgate (called Deepgate until version 3.3) is a game about keeping the gate between the mines of the Underdeep and the lit town of Lanternhold. Check papers, compare seals, question travellers and decide who gets in.

## Play in your browser (iPhone, iPad, Android, any computer)

**[tikbo.github.io/Deepgate](https://tikbo.github.io/Deepgate/)**

On an iPhone or iPad: open the link in Safari, tap the Share button, then **Add to Home Screen**. Wickgate then opens from your home screen like an app, full screen, and also works offline. Your saves stay on your device.

## Downloads

The games are on the [Releases page](https://github.com/tikbo/Deepgate/releases/latest). For your computer:

- **Windows**: `Deepgate-Windows.zip` (unzip it and run `Deepgate-Setup.exe`)
- **Mac** (Apple silicon and Intel): `Deepgate-Mac.zip`
- **Linux**: `Deepgate-Linux.zip`

And the phone version:

- **Android** (7.0 and newer): `Deepgate.apk`

The files keep their old name, because installed games look for it when they update. `README.txt` explains how to install each one.

## Updates

The installed games check [`version.json`](version.json) when they start. If it lists a newer version than the one installed, the game shows what is new. On Windows, Linux and Android "Update now" downloads and installs it (from 3.3.0 on); otherwise the button opens the download page.

To announce a new version, raise the `version` of that edition in `version.json` and add a `changes` entry with its notes. Notes can also be given per language, for example `notes_fr` or `notes_nl`; English `notes` are used for every other language.

## Thanks

Special thanks to Spacelorian, Bandit®Pepega and Lolfunking for their creative input and for testing the game.
