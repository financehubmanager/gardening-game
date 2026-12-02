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

---

# TEST REPORT — v3 revisi R3 (verifikasi independen, 2 Des 2026 ~20:45 WIB)

**Game:** Season's Keep — bounty `best-gardening-game-20261201-2200` ($100)
**Repo:** `~/workspace/makefun/gardening-game` · **HEAD:** `1b69ab2` ("Season's Keep v3 — R3 revision")
**Pembanding v2 ter-submit:** `ff41668` (submission 01a2355b, R2 #553/5.501, 56,3%)
**Peran:** TESTER independen — TIDAK membangun v3, tidak mengubah kode apa pun. Semua angka di
bawah ini diukur sendiri dari file/gambar/kode, bukan dikutip dari BUILD_REPORT/FIX_REPORT.
**Cakupan yang dijalankan:** baca keempat screenshot sebagai gambar, `git show ff41668:screenshots/`
+ perbandingan piksel per-region (PIL), `node --check` 8/8, `MAKEFUN_OUTPUT_DIR` `node main.ts` 2×,
re-shoot CDP 4/4 (`~/workspace/makefun/gardening-shoot.mjs`, seed 7), simulasi order mandiri dari
`game/src/world.js` repo (harness sendiri + reproduksi harness builder yang file-nya
byte-identik dengan repo). **Tidak ada execution-risk check yang muncul di langkah mana pun.**

## 1. Screenshot 4/4 — dimensi & ukuran ✓

`file` + PIL + `ls`, keempat file di `screenshots/`:

| File | `file` / PIL | Ukuran | ≤256 KiB |
|---|---|---|---|
| 1-play.jpg | JPEG 1280×720 | 113.251 byte | ✓ |
| 2-start.jpg | JPEG 1280×720 | 86.697 byte | ✓ |
| 3-harvest.jpg | JPEG 1280×720 | 114.281 byte | ✓ |
| 4-end.jpg | JPEG 1280×720 | 83.955 byte | ✓ |

Sesuai klaim builder sampai byte. md5 repo:
`1-play 9f419559…`, `2-start 0b39284b…`, `3-harvest 976c5faa…`, `4-end 45160d5f…`.

## 2. Semua klaim visual v3 hadir — dibaca dari gambar ✓

### 2.1 Cover — `1-play.jpg` (Summer · Day 6 of 10, Day 16 of 40)

- **Strip order:** `MARKET ORDER · Tomato ×4 → +96c` + bar progres terisi ~setengah + `2/4` —
  terbaca penuh, di dalam panel kanan (y≈505–545, panel berakhir y=548), tidak bertabrakan
  dengan teks apa pun. Bonus 96 = 4 × 24c (Tomato value 24) ✓; need 4 ∈ [2,4] ✓.
- **Glow emas READY: 7 bed READY** (baris 1: kol 1, 5; baris 2: kol 4; baris 3: kol 1, 2, 3, 5)
  — semuanya berbingkai emas + glow, label `READY` tetap terbaca jelas di atas tanah, tanaman
  tidak tertutup. Sesuai klaim (7 READY).
- **Dekorasi margin:** scarecrow kecil pojok kiri bawah (x≈3–21, y≈686–719), bunga liar di
  strip rumput bawah (y≈709–717) dan celah kebun–toolbar (y≈546–554), satu kupu-kupu oranye
  di (1180, 708). Tidak ada yang menyentuh bed/panel/toolbar (bukti piksel §3).
- **Semua elemen v2 utuh:** countdown di tiap bed tumbuh (`Growing · 1d`, `Sprout · 3d`,
  `Seed · 3d`, dst. — sama persis dengan v2, lihat §3); panel benih
  `Radish · 3d`, `Lettuce · 4d`, `Tomato · 6d ★×2`, `Pumpkin · 9d`; baris bonus
  `Bonus: Tomato ×2 · Next Autumn: Pumpkin ×2`; 1 weed di bed pojok kanan-bawah (plot 17);
  kaleng biru di tangan di atas bed READY baris 2 kol 4; koin **620**, `earned 908`,
  `Day 16 of 40`, `Summer · Day 6 of 10` — **angka-angka ini IDENTIK dengan v2**
  (dibaca dari kedua gambar), jadi tidak ada regresi angka di cover.
- **Cek khusus tabrakan v2** (`earned 908` vs baris bonus): keduanya terbaca penuh tanpa
  huruf tertimpa, posisi tidak berubah dari v2.

### 2.2 Harvest — `3-harvest.jpg` (Summer · Day 10 of 10, Day 20 of 40)

- **Strip order:** `MARKET ORDER ✓ DONE  +96c` + bar hijau penuh + `4/4` ✓.
- **Bed READY dihitung manual: 13** — baris 1: 5, baris 2: 4, baris 3: 4 — sesuai klaim v1/v2.
  Semuanya ber-glow emas, label tetap terbaca.
- **Basket kursor** terlihat di (~x=700, y=255) di atas bed READY baris 2 kol 5 ✓.
- Koin **716**, `earned 1057`, panel HARVEST `×23/×15/×9/×4` — **identik dengan v2**.
- Baris bonus dan panel benih `· 3d/4d/6d/9d` hadir, tanpa tabrakan.

### 2.3 End — `4-end.jpg` (Winter · Day 10 of 10, Day 40 of 40)

- Overlay: `You earned 3241 coins in 40 days` — konsisten dengan HUD `earned 3241` ✓.
  **Naik dari 3055 (v2): +186** — sesuai klaim; angka ini emergent dari bonus order selama
  40 hari staging (bukan hardcode: re-shoot §5 mereproduksi frame ini md5-identik).
- `Harvests: 135 crops — radish 56, lettuce 36, tomato 28, pumpkin 15` —
  56+36+28+15 = **135 ✓**; panel HARVEST kanan `×56/×36/×28/×15` sama ✓ (identik dengan v2).
- `Best harvest so far: 3241 coins` konsisten ✓.
- Strip order: `MARKET ORDER · Tomato ×3 → +72c, 0/3` — 3 × 24 = 72 ✓, need 3 ∈ [2,4] ✓.
- Baris bonus `Bonus: Radish ×2 · Next Spring: Lettuce ×2` benar per config ✓.

### 2.4 Start — `2-start.jpg` (Spring · Day 3 of 10)

- Strip order **alami** (bukan hardcode di shots.js — hanya play & harvest yang di-stage):
  `MARKET ORDER · Lettuce ×3 → +42c, 0/3` — 3 × 14 = 42 ✓, need 3 ∈ [3,5] ✓.
- Overlay `SEASON'S KEEP` rapi, 5 baris teks + hint terbaca penuh; countdown di balik overlay
  konsisten (`Seed · 7d` = Pumpkin 9−2 ✓); koin 6, `earned 0` ✓.

## 3. Regresi vs v2 — perbandingan piksel per-region (PIL, mean |Δ| / % piksel kuat >40) ✓

`git show ff41668:screenshots/*` vs `screenshots/` v3:

| Region | 1-play | 2-start | 3-harvest | 4-end |
|---|---|---|---|---|
| HUD atas (y 0–95) | 0,89 / 0,70% | 0,00 / 0,00% | 2,20 / 1,74% | 0,85 / 0,23% |
| Bed (y 96–555, x 24–1000) | 4,18 / 3,09% | 0,03 / 0,03% | 7,05 / 5,71% | 1,58 / 0,12% |
| Panel atas (y 96–500) | 12,22 / 7,34% | 5,94 / 6,24% | 12,32 / 7,39% | 6,04 / 6,31% |
| Zona strip panel (y 500–555) | 51,26 / 41,71% | 22,23 / 16,16% | 53,95 / 41,23% | 22,24 / 16,24% |
| Toolbar (y 556–695) | 0,14 / 0,05% | 0,07 / 0,01% | 0,14 / 0,05% | 0,08 / 0,01% |
| Margin bawah (y 696–720) | 2,85 / 2,41% | 1,37 / 1,08% | 2,85 / 2,41% | 1,37 / 1,08% |

Interpretasi (semua perubahan terlokalisasi pada yang disengaja, tidak ada elemen hilang):

- **Toolbar praktis tak berubah** (mean ≤0,14) — dekorasi tidak menyentuh toolbar.
- **HUD:** selisih berkorelasi dengan jumlah READY (start 0 READY → 0,00; end → 0,85;
  cover 7 READY → 0,89; harvest 13 READY → 2,20) = bleed glow `shadowBlur 16` dari bed baris
  atas ke pita HUD, BUKAN perubahan teks/layout — angka HUD dibaca identik di kedua versi (§2).
- **Bed:** glow di sekeliling bed READY (makin banyak READY → makin besar selisih).
  Start nyaris nol (0,03) karena tidak ada bed READY di shot itu — kontrol negatif yang
  menguatkan bahwa selisih bed = glow semata.
- **Panel atas:** pergeseran baris `y += 22 → 20` (4 baris HARVEST naik ~8px) + strip baru;
  semua angka panel dibaca identik dengan v2 (§2).
- **Zona strip + margin bawah:** hanya strip order baru dan dekorasi margin.
- **Tidak ada** teks terpotong/overlap baru, bed/panel/toolbar tertutup, atau label yang
  dikaburkan glow — diverifikasi dari gambar, bukan hanya dari angka.

## 4. Dossier + determinisme (diukur sendiri) ✓

- `MAKEFUN_OUTPUT_DIR=/tmp/t-out1 node main.ts` dan `/tmp/t-out2 node main.ts` — **tanpa
  execution-risk check**, keduanya selesai bersih.
- **md5 dossier identik 3 arah:** `/tmp/t-out1`, `/tmp/t-out2`, dan `out/dossier.json` repo =
  `c9122bdd0a651164a58bd4496e1fee29` — sesuai klaim builder.
- Ukuran dossier **585.524 byte** (< 1,5 MiB) ✓; `schema: makefun/dossier/v1`, `cover: 0`,
  `images: 4`, teks outline 52.443 karakter.
- **sha256 keempat gambar di dossier vs file `screenshots/` — ALL MATCH (4/4):**
  `1-play 6f552660…`, `2-start be293e65…`, `3-harvest b435df62…`, `4-end cde42d25…`
  (dihitung dari base64 ter-decode di dossier vs file di disk).
- Screenshot di `/tmp/t-out1/screenshots/` dan `/tmp/t-out2/screenshots/` md5-identik dengan
  file repo keempatnya — `main.ts` 2× byte-identical.

## 5. Re-shoot independen 4/4 md5-identik ✓

CDP (`gardening-shoot.mjs`, DeviceMetricsOverride 1280×720, seed 7, server lokal sudah jalan
di 127.0.0.1:8123), output ke `/tmp/re-*.jpg`:

| Shot | Re-shoot md5 | Repo md5 | Hasil |
|---|---|---|---|
| 1-play | `9f419559…` | `9f419559…` | identik |
| 2-start | `0b39284b…` | `0b39284b…` | identik |
| 3-harvest | `976c5faa…` | `976c5faa…` | identik |
| 4-end | `45160d5f…` | `45160d5f…` | identik |

PIL: keempat hasil re-shoot (1280, 720) JPEG. Satu-satunya log error saat shoot: `favicon.ico`
404 — kosmetik, sudah ada sebelumnya (game tidak punya favicon), bukan cacat v3.

## 6. Logika order — baca kode + simulasi mandiri ✓

Dibaca `game/src/world.js` (diff v2→v3: +`EVENT_ORDER=512`, `ORDER_NEED`, `newOrder()`,
panggilannya di `reset()`/`endDay()`, blok progres di `applyTool` harvest) dan `render.js`
(strip order, glow, `drawDecorations`, `PANEL.h` 444→452) dan `config.js`
(hanya `PANEL.h` + komentar; tidak ada perubahan tuning lain):

- **Seeded & deterministik:** `newOrder()` hanya memakai `random()` injeksi (mulberry32,
  `random.js` tidak berubah). Dua run seed 7 dengan aksi sama → hasil byte-identik
  (JSON sim sama persis). Tidak ada `Date`/`Math.random` di `world.js`; `Math.random` hanya
  di `main.js:21` sebagai fallback seed bila tanpa `?seed=` (sudah ada sejak v1; shot pakai
  seed=7). Tidak ada `fetch`/`http`/`WebSocket`/`XMLHttpRequest` di `game/` — satu-satunya
  `http://localhost` ada di `serve.ts`/komentar (sudah ada sebelumnya).
- **Need sesuai jadwal:** 200 order segar (seed 99) — rentang need terukur persis klaim:
  Radish [4,6], Lettuce [3,5], Tomato [2,4], Pumpkin [2,3]. **Bonus = need × value**
  terverifikasi di semua 200 order (0 mismatch).
- **Progres hanya dari panen tanaman order:** kode hanya menambah `order.have` di cabang
  harvest saat `cropIndex === order.crop` dan `!order.done`. **Bonus tepat sekali:**
  di semua run sim, jumlah `EVENT_ORDER` == jumlah order selesai (mis. seed 7 mixed: 6 == 6),
  dan `done` mengunci pembayaran berikutnya.
- **Kadaluwarsa:** `endDay()` memanggil `newOrder()` sebelum hari bertambah (kecuali hari
  terakhir → `over`); order hari-1 `{crop:2, need:3, bonus:72}` berubah setelah 5 hari
  menjadi `{crop:0, need:4, bonus:36}` — order tak terpenuhi hilang tanpa bonus ✓.
- **Simulasi mandiri (harness sendiri, `/tmp/tester-sim/sim.mjs`, impor langsung file repo,
  rotasi tanam BERBEDA dari builder):** 40 hari × 8 seed — mixed **34/320 (10,6%)**,
  mean earned **3.463**; fokus-order **31/320 (9,7%)**, mean earned **3.516**.
- **Reproduksi harness builder** (`/tmp/order-sim/sim.mjs` — file `world.js`/`random.js`/
  `config.js`-nya byte-identik dengan repo): mixed **18/320 (5,6%)**, mean earned **3.288**;
  fokus **30/320 (9,4%)**, mean earned **3.536** — **persis klaim builder**.
  Selisih mixed 18 vs 34 antar harness murni akibat rotasi tanam yang berbeda; arahnya sama:
  order bisa selesai dengan laju bermakna di kedua kebijakan, dan earned di atas baseline
  v2 (3.055) di semua mode/harness. Baseline v2 3.055 sendiri konsisten dengan end shot v2.

## 7. Kode ✓

- `node --check` **8/8 lulus**: `audio, config, input, main, random, render, shots, world.js`.
- `git diff ff41668..HEAD --stat`: hanya `config.js` (PANEL.h), `render.js` (+glow/strip/
  dekorasi), `shots.js` (staging order play/harvest), `world.js` (+order), `screenshots/`,
  dan laporan (BUILD/FIX_REPORT). Tidak ada perubahan `main.ts`, `vendor/`, atau file lain.
- Catatan transparan (bukan cacat): nilai strip di cover (`2/4`) dan harvest (`DONE 4/4`)
  di-stage eksplisit di `shots.js` (terdokumentasi di kode), BUKAN emergent dari play —
  karena selama staging 15/19 hari itu nol order selesai (buktinya: earned/koin cover &
  harvest identik dengan v2, 908/620 dan 1057/716). Efek mekanik yang emergent terbukti
  di end shot (+186, direproduksi md5-identik §5) dan di simulasi §6.

## Cacat

- **Minor — komentar tidak akurat di `world.js`:** `newOrder()` dikomentari
  "(exactly three draws, so the stream stays repeatable)" padahal kode melakukan tepat
  **dua** draw (`crop`, lalu `need`). Tidak berdampak fungsional: determinisme terverifikasi
  (§6). Saran: perbaiki komentar menjadi "two draws" di revisi berikut; bukan blocker.
- **Catatan (bukan cacat):** log console shoot menampilkan `favicon.ico` 404 (§5) —
  kosmetik dan sudah ada sebelum v3.

Tidak ada cacat kritis. Tidak ada cacat major.

---

## VERDICT v3: **LAYAK SUBMIT**

Semua klaim builder terverifikasi dari nol: strip order + glow READY + dekorasi hadir dan
terbaca di keempat frame; semua elemen v2 utuh (angka HUD/panel/bed cover & harvest identik
dengan v2, regresi piksel terlokalisasi hanya pada perubahan yang disengaja); screenshot
4/4 1280×720 ≤256 KiB; dossier 585.524 byte md5 `c9122bdd…` identik di 2 run segar +
repo, sha256 gambar ALL MATCH; re-shoot 4/4 md5-identik; `node --check` 8/8; logika order
seeded, need sesuai jadwal, bonus sekali, kadaluwarsa harian, tanpa RNG/network tak
berseed — dan simulasi mandiri (34/320 mixed, 31/320 fokus; reproduksi harness builder
18/320 & 30/320 persis) membuktikan order dapat diselesaikan dengan laju bermakna serta
earned di atas baseline v2 (3.055) di semua mode. End shot 3.241 (+186 vs v2) konsisten
dengan bonus order. Satu-satunya temuan adalah komentar "three draws" yang seharusnya
"two draws" (minor, tanpa dampak). R3 cutoff 23:00 WIB — siap ke sim-judge.
