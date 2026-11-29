# Kasir Kami POS V2 - Paket APK

Aplikasi sudah dibundel offline penuh (Tailwind, ikon, QR, dan font ada di folder www/assets).

## Cara build APK (tanpa Android Studio, cukup dari HP)

1. Buat repo baru di GitHub (boleh private), lalu unggah seluruh isi folder ini
   (termasuk folder .github).
2. Buka tab Actions > "Build APK" > Run workflow (atau otomatis saat push ke main).
3. Tunggu sekitar 5-8 menit, lalu unduh artifact "kasir-kami-apk" (berisi app-debug.apk).
4. Pasang di HP (izinkan "instal dari sumber tidak dikenal").

Lewat Termux (opsional):
    pkg install git nodejs
    git init && git add . && git commit -m "kasir kami"
    git remote add origin <URL-repo> && git push -u origin main

## Build lokal (Android Studio / JDK 17 + Android SDK)

    npm install
    npx cap add android
    npx cap sync android
    cd android && ./gradlew assembleDebug

APK ada di android/app/build/outputs/apk/debug/app-debug.apk

## Catatan penting

- APK ini bertipe debug: cukup untuk dipasang di perangkat sendiri. Untuk Play Store
  perlu APK/AAB release yang ditandatangani (keystore).
- Data tersimpan di perangkat. Backup dan ekspor CSV akan membuka menu Bagikan
  (simpan ke Drive, WhatsApp, atau File). Lakukan backup rutin.
- Mengganti PIN bawaan (Owner 123456, Kasir 111222) wajib sebelum dipakai.
- Cetak Struk di APK membuka menu Bagikan (teks struk). Untuk printer thermal
  Bluetooth perlu plugin tambahan.
- Pembayaran QRIS/VA masih simulator.
