# TEST REPORT — v2 revisi R2 (verifikasi ulang pasca-perbaikan dimensi)

**Game:** Season's Keep — bounty `best-gardening-game-20261201-2200` ($100)
**Repo:** `~/workspace/makefun/gardening-game` · **Pembanding v1 ter-submit:** `/tmp/gardening-v1-old`
**Peran:** TESTER independen — hanya memeriksa, tidak mengubah kode apa pun.
**Batasan yang dipatuhi:** TIDAK menjalankan `node main.ts`, `node --check`, playtest Node, atau
re-shoot (blokir execution-risk check sesi sebelumnya). Verifikasi hanya baca file, baca gambar,
dan tool baca-saja (`file`, PIL, `sha256sum`/`md5sum`, `git diff`, `grep`).
**Dasar perubahan:** `FIX_REPORT.md` §5–§6 (koordinator).

---

## 1. Dimensi screenshot baru — PIPIHAN HILANG ✓

`file` + PIL, keempat file di `screenshots/`:

| File | `file` | PIL | Ukuran |
|---|---|---|---|
| 1-play.jpg | JPEG 1280×720 | (1280, 720) | 106.393 byte |
| 2-start.jpg | JPEG 1280×720 | (1280, 720) | 84.257 byte |
| 3-harvest.jpg | JPEG 1280×720 | (1280, 720) | 106.048 byte |
| 4-end.jpg | JPEG 1280×720 | (1280, 720) | 80.106 byte |

Semua ≤256 KiB (gate screenshots) dan 1280×720. Blocker verifikasi pertama (1280×520,
terpipihkan vertikal ~28%) **sudah tidak ada**.

**Bukti numerik pipihan hilang (diukur dengan PIL, bukan sekadar dilihat):**

- Ikon koin (HUD kiri atas): profil piksel emas di `1-play.jpg` — bbox 23×26 px
  (x 320–342, y 31–56), lebar baris 16 px (y=34) → 22 px (y=40) → 23 px (y=46) →
  19 px (y=52): sempit di atas/bawah, terlebar di tengah = **lingkaran**.
  Nilai **identik** dengan v1 (23×26 px, profil baris sama ±1 px).
- Tepi bed (field penuh): piksel tanah pertama/terakhir pada kolom x=100 —
  v2: y 92–543; v1: y 92–543 — **identik piksel demi piksel**. Frame yang terpipihkan
  1280×520 akan memampatkan rentang ini menjadi ~y 66–392; tidak terjadi.
- Perbaikan di kode terkonfirmasi di file (di luar repo, `~/workspace/makefun/gardening-shoot.mjs:73`):
  `Emulation.setDeviceMetricsOverride { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false }`.

## 2. Semua perubahan v2 masih hadir di frame baru ✓

Dibaca langsung dari gambar (1280×720) + dihitung manual. Rumus countdown dari
`game/src/config.js` + `render.js:303`: `left = CROPS[plot.crop].days − plot.growth`
(Radish 3d, Lettuce 4d, Tomato 6d, Pumpkin 9d).

### 2.1 Cover — `1-play.jpg` (Summer · Day 6 of 10, Day 16 of 40)

- **Countdown di tiap bed tumbuh — 10/10 bed non-READY berlabel**, contoh dicek terhadap rumus:
  `Seed · 3d` (baris 1, kol 6 — Radish 3−0=3 ✓), `Sprout · 6d` (baris 3, kol 4 —
  Pumpkin 9−3=6 ✓), `Sprout · 3d` (baris 1, kol 3 — Lettuce 4−1=3 ✓),
  `Growing · 1d` (baris 1, kol 2 dan baris 2, kol 1/6 — Radish 3−2=1 / Lettuce 4−3=1 ✓).
  Semua label dalam rentang 1–6 hari, konsisten dengan `days` 3/4/6/9 minus `growth` ≥ 0.
- **Komposisi bed (dihitung):** 7 READY + 6 Growing + 3 Sprout + 1 Seed = 17 tanaman
  + 1 bed weed = 18 bed — sesuai klaim FIX_REPORT §5.5.
- **Panel benih:** `Radish · 3d`, `Lettuce · 4d`, `Tomato · 6d ★×2`, `Pumpkin · 9d` — lengkap.
- **Baris bonus HUD:** `Bonus: Tomato ×2 · Next Autumn: Pumpkin ×2` (y≈73, terpusat).
  Tidak ada tabrakan glif: `earned 908` berakhir di x≈385, baris bonus mulai x≈425;
  keduanya terbaca penuh, tidak ada huruf tertimpa.
- **1 weed di bed pojok kanan-bawah** (plot 17, baris 3 kol 6): rumpun gulma hijau terlihat
  jelas di bed kosong; v1: 0 weed di semua shot.
- **Kaleng di tangan:** watering can biru digambar di atas bed READY baris 2 kol 4
  (kursor, ~x=585, y=300), sesuai `drawCursor` baru (render.js).

### 2.2 Harvest — `3-harvest.jpg` (Summer · Day 10 of 10, Day 20 of 40)

- **Bed READY dihitung manual: 13** — baris 1: 5 (kol 1, 3, 4, 5, 6), baris 2: 4
  (kol 2, 3, 4, 5), baris 3: 4 (kol 1, 3, 5, 6). Sesuai klaim v1/v2.
- **Basket kursor terlihat:** keranjang cokelat berisi 2 buah merah di tangan pada
  (~x=700, y=255), di atas bed READY baris 2 kol 5 — `drawBasket` di `drawCursor`
  (render.js) bekerja. Di v1 shot ini tidak ada kursor sama sekali.
- Panel benih `· 3d/4d/6d/9d` dan baris bonus `Bonus: Tomato ×2 · Next Autumn: Pumpkin ×2`
  hadir, tanpa tabrakan.

### 2.3 End — `4-end.jpg` (Winter · Day 10 of 10)

- HUD: `Day 40 of 40` ✓, `Winter · Day 10 of 10` ✓, `Year complete` ✓.
- Overlay: `You earned 3055 coins in 40 days` — konsisten dengan HUD `earned 3055` ✓.
- `Harvests: 135 crops — radish 56, lettuce 36, tomato 28, pumpkin 15` —
  56+36+28+15 = **135 ✓**. Panel HARVEST kanan menunjukkan angka yang sama
  (Radish ×56, Lettuce ×36, Tomato ×28, Pumpkin ×15) ✓.
- `Best harvest so far: 3055 coins` konsisten dengan total earned ✓.
- Baris bonus: `Bonus: Radish ×2 · Next Spring: Lettuce ×2` — benar per config
  (Winter bonus index 0 = Radish; musim berikut Spring bonus index 1 = Lettuce) ✓.

### 2.4 Start — `2-start.jpg` (Spring · Day 3 of 10)

- Overlay `SEASON'S KEEP` rapi, semua 5 baris teks + hint terbaca penuh, tidak ada
  teks terpotong di tepi overlay (overlay x≈340–940, y≈150–535).
- Countdown terlihat di balik overlay yang teredup: `Growing · 1d`, `Sprout · 2d`,
  `Sprout · 4d`, `Seed · 7d` (Pumpkin 9−2=7 ✓) — konsisten.
- Baris bonus latar: `Bonus: Lettuce ×2 · Next Summer: Tomato ×2` (Spring bonus
  index 1 = Lettuce; Summer bonus index 2 = Tomato ✓).

## 3. Tidak ada regresi visual BARU akibat re-shoot ✓

Perbandingan piksel v2 vs v1 (`/tmp/gardening-v1-old/screenshots/`, PIL, mean |Δ| per kanal):

| File | Mean \|Δ\| | Piksel berubah kuat (>40) |
|---|---|---|
| 1-play.jpg | 1,77 | 0,49% |
| 2-start.jpg | 1,04 | 0,18% |
| 3-harvest.jpg | 1,64 | 0,37% |
| 4-end.jpg | 0,96 | 0,14% |

Selisih sekecil ini hanya konsisten dengan perubahan yang disengaja (label countdown,
baris bonus, weed, kursor basket/kaleng) — **tidak ada pergeseran layout, elemen hilang,
atau teks terpotong/overlap baru**. Geometri field identik dengan v1 (§1). Tidak ada cacat
visual baru yang ditemukan di keempat frame.

## 4. Dossier `out/dossier.json` ✓

- **sha256 keempat gambar di dossier vs file `screenshots/` — ALL MATCH (4/4):**
  `1-play.jpg b242e6b2…`, `2-start.jpg 577ec78a…`, `3-harvest.jpg d17327f7…`,
  `4-end.jpg 2ab1560e…` (dihitung dari base64 ter-decode di dossier vs file di disk).
- Ukuran dossier: **551.085 byte** (< 1,5 MiB) ✓. `cover: 0`, `images: 4`,
  `schema: makefun/dossier/v1`, teks outline 46.653 karakter.
- **Klaim determinisme terverifikasi:** `md5sum out/dossier.json out2/dossier.json
  out3/dossier.json` = `280a2eeb783937db028e80a3a75b2ad4` **untuk ketiganya** — identik,
  sesuai klaim FIX_REPORT §6. Screenshot di `out*/screenshots/` juga md5-identik
  antar run (`1-play 641cd050…`, `3-harvest 4dd86092…`, dst.).
- Catatan (bukan cacat): FIX_REPORT §6 menulis dossier "551.235 byte", sedangkan file
  yang terukur 551.085 byte (selisih 150 byte). md5 yang diklaim cocok persis, jadi ini
  kemungkinan salah ketik di laporan koordinator, bukan masalah artefak.

## 5. `git diff` / `git status` — hanya file yang seharusnya berubah ✓

`git diff --stat` vs HEAD (`090a61c`):

```
game/src/render.js        | 80 ++++----  (countdown, panel ·Nd, baris bonus, drawBasket/drawShovel, drawCursor)
game/src/shots.js         |  6 ++++      (weed plot 17 di stageShot('play'))
screenshots/1-play.jpg   | Bin 99492 -> 106393
screenshots/2-start.jpg  | Bin 78553 -> 84257
screenshots/3-harvest.jpg| Bin 99306 -> 106048
screenshots/4-end.jpg    | Bin 75024 -> 80106
```

- **`game/src/world.js`: 0 baris diff — TIDAK berubah** (aturan gameplay utuh) ✓.
- `main.ts`, `vendor/`, `game/` lainnya: tidak ada perubahan tracked.
- Untracked hanya laporan + artefak build: `BUILD_REPORT.md`, `FIX_REPORT.md`,
  `SIM_JUDGE_REPORT.md(.json)`, `TEST_REPORT.md`, `out/`, `out2/`, `out3/`,
  `transcripts.tar.gz` — bukan kode game.
- **Tidak ada referensi network baru di `game/`** (grep baca-saja): satu-satunya
  kecocokan `src=` adalah `<script type="module" src="./src/main.js">` di
  `game/index.html:17` (impor lokal). Tidak ada `http://`, `https://`, `fetch(`,
  `WebSocket`, atau `XMLHttpRequest` di `game/`, `main.ts`, maupun `vendor/`.

## Cacat

Tidak ada. Satu catatan non-cacat: selisih angka ukuran dossier di FIX_REPORT §6
(551.235 vs 551.085 byte terukur) — md5 terverifikasi identik, tidak memengaruhi
apa pun.

---

## VERDICT: **LAYAK SUBMIT**

Blocker verifikasi pertama (screenshot 1280×520 terpipihkan) terbukti diperbaiki:
keempat screenshot 1280×720, ikon koin lingkaran, tepi bed identik dengan v1.
Semua perubahan v2 hadir dan terhitung benar (countdown sesuai rumus `days − growth`,
13 READY di harvest, 1 weed di cover, basket di tangan, angka end konsisten
135 = 56+36+28+15). Dossier sha256 ALL MATCH, deterministik 3 run (md5 `280a2eeb…`),
world.js tidak berubah, tidak ada network baru. Tidak ditemukan regresi visual baru.
