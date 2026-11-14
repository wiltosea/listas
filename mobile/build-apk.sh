#!/usr/bin/env bash
# Gera o APK de uso pessoal (arm64), assinado com a chave em ~/.config/listas/. Saída: ~/Listas.apk
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME="$HOME/Android/jdk" ANDROID_HOME="$HOME/Android/Sdk" EXPO_NO_TELEMETRY=1
export PATH="$JAVA_HOME/bin:$PATH"
K="$HOME/.config/listas"
P="$(cat "$K/senha.txt")"
npx expo prebuild -p android --no-install
(cd android && ./gradlew assembleRelease --console=plain -PreactNativeArchitectures=arm64-v8a \
  -Pandroid.injected.signing.store.file="$K/release.jks" -Pandroid.injected.signing.store.password="$P" \
  -Pandroid.injected.signing.key.alias=listas -Pandroid.injected.signing.key.password="$P")
cp android/app/build/outputs/apk/release/app-release.apk "$HOME/Listas.apk"
echo "APK em $HOME/Listas.apk"
