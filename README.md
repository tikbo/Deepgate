# Deepgate

A checkpoint at the bottom of the world. Made by **Tikbo**.

Deepgate is a game about keeping the gate between the mines of the Underdeep and the lit town of Lanternhold. Check papers, compare seals, question travellers and decide who gets in.

## Downloads

The games are on the [Releases page](https://github.com/tikbo/Deepgate/releases/latest). The native edition (built with its own engine):

- **Windows**: `Deepgate-Native-Windows.zip` (unzip it and run `Deepgate-Native-Setup.exe`)
- **Mac** (Apple silicon and Intel): `Deepgate-Native-Mac.zip`
- **Linux**: `Deepgate-Native-Linux.zip`

And the phone version:

- **Android** (7.0 and newer): `Deepgate.apk`

`README.txt` explains how to install each one.

## Updates

The installed games check [`version.json`](version.json) when they start. If it lists a newer version than the one installed, the game shows "Please update your game" with the changelog and, when the edition has a `download` link, a button to the download.

To announce a new version, raise the `version` of that edition in `version.json` and add a `changes` entry with its notes. Notes can also be given per language, for example `notes_fr` or `notes_nl`; English `notes` are used for every other language.

## Thanks

Special thanks to Spacelorian, Bandit®Pepega and Lolfunking for their creative input and for testing the game.
