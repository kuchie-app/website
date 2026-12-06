---
title: Cara memasang Kuchie di iPhone dan iPad
description: "Pilih cara memasang Kuchie di iPhone dan apa yang dibutuhkan tiap cara."
sidebar:
  label: Pasang Kuchie
  order: 2
---

Kuchie belum tersedia di App Store. Untuk memasangnya, unduh file IPA terbaru dari [beranda resmi Kuchie](/id/) atau [GitHub Releases](https://github.com/kuchie-app/Kuchie/releases), lalu tandatangani file itu dengan Apple ID milikmu. Cara ini disebut *sideload*. Halaman [Unduh](/id/download/) mencantumkan kode SHA-256 untuk [memeriksa file unduhan](/id/guides/verify-download/).

## Pilih cara

| Cara | Butuh komputer | Refresh | Cocok untuk |
| --- | --- | --- | --- |
| [AltStore](/id/guides/install-altstore/) | Ya, untuk instal dan refresh | Tiap 7 hari dengan Apple ID gratis, lewat Wi-Fi bersama AltServer | Kebanyakan orang |
| [SideStore](/id/guides/install-sidestore/) | Hanya untuk setup pertama | Tiap 7 hari, langsung di iPhone | Yang tidak mau selalu butuh komputer |
| [Akun developer sendiri](/id/guides/install-developer/) | Ya | Setahun sekali | Anggota Apple Developer berbayar dan yang build dari source |

## Sebelum mulai

- **Developer Mode.** Di iOS 16 ke atas, app hasil sideload baru bisa dibuka setelah kamu menyalakan **Settings → Privacy & Security → Developer Mode** dan me-restart iPhone. iOS akan memintanya saat pertama kali membuka app sideload.
- **Batas Apple ID gratis.** Akun gratis hanya bisa punya tiga app sideload aktif sekaligus, dan tiap instalasi bertahan tujuh hari kecuali di-refresh. Refresh tidak menghapus library dan pengaturan.
- **Unduh IPA** bernama `Kuchie-vX.Y.Z-unsigned.ipa` dan file `.sha256` di sampingnya.

:::caution
Pasang Kuchie hanya dari website ini atau github.com/kuchie-app. Salinan dari tempat lain bisa saja sudah diubah.
:::
