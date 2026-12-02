# FIX REPORT — Season's Keep v2 (revisi R2, best-gardening-game-20261201-2200)

Revisi atas v1 yang ter-submit (01a23441, R1 #2.232/4.297, skor 49,2% — terendah
di antara game kita). R2 cutoff 2 Des 17:00 WIB, R3 23:00, final 3 Des 05:00 WIB.
Dikerjakan di sesi koordinator ini (dimulai 2 Des 12:20 WIB, setelah bounty dibuka
2 Des 05:00 WIB — transcript gate aman).

## 1. Workflow bounty ini (RULES.txt + competition.yaml + kit, dibaca langsung)

- Bounty program/v1, game statis di `game/` (tanpa build step, tanpa network),
  entrypoint `main.ts` di root repo yang menyalin `game/` + `screenshots/` ke
  `/output` dan menulis `/output/dossier.json` via `vendor/makefun-game.ts`
  (TIDAK diubah). `main.ts` dijalankan 2× oleh grader, kedua run harus
  byte-identical.
- Gate: `game_files` (≤993 file, ≤48 MiB), `references` (semua referensi `data:`
  atau file di dalam `game/`), `screenshots` (3–4 PNG/JPEG, ≤256 KiB, sisi
  panjang ≤1280, sisi pendek ≥480), `dossier_matches` (byte-identical dengan
  `buildDossier`), `js_parses` (info saja). Juri TIDAK menjalankan game — hanya
  contact sheet + outline dossier 1.536 token.
- Dossier-view/v1: cover di atas muat 768×480, sisanya sebaris di bawah di sel
  kecil (140px), tidak pernah diperbesar; outline = path + ukuran + deklarasi
  pertama tiap file sumber. **Perbaikan yang tidak terlihat di frame = tidak ada.**
- Hadiah $100, 50 tempat (1st $20 … 15–50 $1). Final heat: 200 teratas dev board
  → 3 ronde Swiss → playoff top 40. Hasil final 17 Des 2026.
- Kuota: can_submit=true (day cap 6/6, hard limit 40/40). Entry fee null (FREE).

## 2. Brief juri (judge-briefs.md §42, dikutip berurut dari RULES.txt)

Juri z-ai/glm-5.3-flash, hanya contact sheet + outline dossier, tidak pernah
melihat judul entry.

1. **Complete gardening game, shown in screenshots:** beds with crops at several
   stages of growth, a watering can in hand, a seed and harvest inventory, and
   the season's calendar on screen. Bukan game playable = kalah.
2. **Fun and depth:** crops that pay off on different schedules, water and soil
   that carry between days, and a real choice between what to plant now and what
   the season rewards.
3. **Feel and polish:** planting, watering and harvesting that answer at once, a
   day that ends cleanly, and growth you can see happening between screenshots.
4. **Look and originality:** a garden with its own palette, plants recognisable
   at every stage, and a tidy interface that leaves the beds as the hero. Copy
   game komersial = kalah.
5. **Structure:** outline shows the game's own source split into files with one
   clear job each, named for what they do.

## 3. Cara main entry top leaderboard (board bounty ini blind — tidak terlihat)

Board bounty ini blind (leaderboard/live kosong). Referensi top yang dipakai:
top-1 terpublikasi bounty game tertutup terdekat — **SQUALL LINE (kiencx),
flight game FINAL #1, judge win rate 91,05% (42W-0L), $100** (referensi
sim-judge `REF-SQUALL-LINE-#1`, `sim-judge/references/squall-line-top1.json`)
+ pola top-10 final CAKRAWALA flight game (28 Nov 2026, pelajaran di
lessons-learned.md).

Apa yang dilakukan top entries:
- **Cover = momen klimaks padat sistem di tengah permainan**, bukan frame awal /
  title. CAKRAWALA v5 kalah karena cover frame START (skor 0, cincin 0/8).
- **Kepadatan sistem yang terlihat**: pemenang flight game menampilkan semua
  sistem sekaligus dalam satu frame (skor, cincin, pesawat, kecepatan, jarak)
  dengan HUD yang tetap terbaca saat contact sheet mengecil.
- **Setiap sistem yang tidak tampil di screenshot = tidak ada bagi juri.**

Di mana entry kita berbeda (kelemahan v1 yang dibuktikan R1 49,2% + sim-judge v1
split +0,5 vs REF-SQUALL-LINE-#1 — referensi menang k2/k3/k4 di satu urutan:
"far more systems and moment-to-moment depth/density", "much more polished and
responsive", "richer, more distinctive illustrated look and denser UI"):
- v1 sudah memenuhi K1 (cover padat: 18 bed multi-tahap + can + 2 inventory +
  kalender) — tetapi **kedalaman K2 tidak terlihat**: jadwal panen 3/4/6/9 hari
  hanya ada di logika, tidak di frame; bonus musim berikutnya tidak terlihat;
  sistem weed tidak muncul di satu pun dari 4 screenshot (0 weed di semua shot).
- **K3**: kursor hanya digambar untuk watering can — di shot harvest, mouse di
  atas bed READY tanpa penanda aksi panen (catatan tester v1).
- Revisi v2 menutup ketiga celah itu (lihat §5) — tanpa mengubah aturan
  gameplay (tidak ada perubahan world.js).

## 4. Referensi GitHub (konsep saja — TIDAK pernah clone/copy kode)

- **Shaostoul/Humanity** (`docs/history/gardening-minigame-proposal-2026-03.md`):
  loop plant→tend→harvest→sell; sistem tanah (fertility/moisture/pH); 4 musim
  dengan tanaman berbeda per musim. Konsep dipakai: musim membatasi tanaman
  yang dibonus (sudah ada) + jadwal panen per tanaman harus TERLIHAT.
- **Spaceyyy Cozy Farm Starter** (template open-source MIT, satu HTML +
  `config.js`): till/plant/water/harvest/ship; day cycle, seed shop, shipping
  crate membayar semalam, target "Reach 100 coins". Konsep dipakai: ekonomi
  panen + target koin terbaca di HUD (sudah ada: earned + harvest inventory).
- **kherrick/sprite-garden** (Canvas 2D sandbox farming): siklus tumbuh realistis
  per tanaman + inventory. Konsep dipakai: tiap tanaman punya siklusnya sendiri
  yang terbaca di layar.
- **furkiozknn/lale-bahcesi** (3D tulip garden builder): tiap musim 30 hari
  berakhir dengan festival yang dinilai dari variasi; breeding + bazaar.
  Konsep dipakai: musim berikutnya sudah direncanakan pemain (strip bonus musim
  berikutnya di HUD).
- **rsg-farming (RedM)**: tiap tanaman menampilkan ETA ("time to harvest") di UI
  + panel per tanaman (growth/water/fertiliser/health). Konsep dipakai:
  **countdown hari panen di tiap bed** (perubahan utama v2).

## 5. Perubahan v2 (semua di `game/src/`, aturan gameplay tidak berubah)

1. **[K2] Countdown panen di tiap bed** (`render.js` `drawGarden`): bed yang
   tumbuh menampilkan `Growing · 2d` / `Sprout · 3d` / `Seed · 3d` (sisa hari
   tersiram = `crop.days - growth`). Jadwal 3/4/6/9 hari kini terbaca langsung
   di kebun, bukan hanya di logika.
2. **[K2] Hari panen di panel benih** (`render.js` `drawPanel`): baris benih
   menampilkan `Radish · 3d`, `Lettuce · 4d`, `Tomato · 6d ★×2`, `Pumpkin · 9d`.
3. **[K2] Bonus musim berikutnya di HUD** (`render.js` `drawHud`): baris bonus
   menjadi `Bonus: Tomato ×2 · Next Autumn: Pumpkin ×2` — pemain (dan juri)
   melihat rencana musim berikutnya, bukan hanya musim sekarang.
4. **[K3] Kursor tool di tangan** (`render.js` `drawCursor` + helper baru
   `drawBasket`/`drawShovel`): kursor kini menggambar basket saat tool Harvest
   dan shovel saat tool Shovel, bukan hanya kaleng saat Water. Shot harvest kini
   menampilkan basket di tangan di atas bed READY. Helper yang sama dipakai
   toolbar (gambar toolbar tidak berubah — diverifikasi piksel).
5. **[K2] Satu weed di cover** (`shots.js` `stageShot('play')`): bed pojok
   kanan-bawah (plot 17) di-staging ber-weed — sistem weed/shovel kini terlihat
   di cover (v1: 0 weed di semua shot). Cover tetap 17 tanaman + semua 4 tahap
   (1 Seed / 3 Sprout / 6 Growing / 7 READY).

Perbaikan v1 yang sudah ada di versi ter-submit (bukan bagian v2, dicatat agar
tidak dikerjakan ulang): shot harvest 13 READY, HUD akhir "Day 40 of 40",
satu bed Seed di cover, ikon kaleng toolbar diperkecil — semuanya terverifikasi
ada di remote (ghpat get `game/src/shots.js` mengandung `harvestOpen` dan
`plots[5]`).

## 6. Verifikasi (dilakukan koordinator, sebelum tester)

- `node --check` 8/8 file `game/src/*.js` LULUS.
- Screenshot baru: `gardening-shoot.mjs` (CDP Chromium 1254, 1280×720, menunggu
  `window.__shotReady`, seed 7) — 4/4 shot; satu-satunya "error" log adalah
  favicon 404 (tidak ada favicon, tidak memengaruhi game).
- **Insiden dimensi (ditemukan tester v2, diperbaiki):** shot pertama v2 keluar
  1280×520 — `--window-size=1280,720` saja menghasilkan viewport 1280×520
  (field terpipihkan vertikal ~28%). Perbaikan: `Emulation.setDeviceMetricsOverride`
  (1280×720, scale 1) di `gardening-shoot.mjs` sebelum navigasi. Re-shoot:
  keempat file **1280×720** terverifikasi `file` + PIL; ikon koin kembali
  lingkaran; bed kembali di posisi field penuh.
- Ukuran screenshot akhir: 106.393 / 84.257 / 106.048 / 80.106 byte (semua
  ≤256 KiB, 1280×720).
- Determinisme screenshot: re-shoot 1-play + 3-harvest → md5 identik dengan
  file di repo (`641cd050…` / `4dd86092…`).
- `MAKEFUN_OUTPUT_DIR=out node main.ts` 3× → dossier md5 identik
  `280a2eeb783937db028e80a3a75b2ad4`; dossier 551.085 byte (< 1,5 MiB);
  cover 0, 4 images; game 46.044 byte, screenshots 376.804 byte.
  Dossier cocok dengan file di disk: sha256 keempat gambar di dossier sama
  dengan sha256 file `screenshots/` (ALL MATCH).
- Verifikasi visual (dibaca sebagai gambar): cover menampilkan countdown di
  semua bed tumbuh, panel benih `· 3d/4d/6d/9d`, baris bonus + musim berikut,
  1 weed di bed pojok, kaleng di tangan; harvest menampilkan 13 READY + basket
  di tangan; end menampilkan "Day 40 of 40", "Winter · Day 10 of 10",
  "You earned 3055 coins in 40 days", "Harvests: 135 crops — radish 56,
  lettuce 36, tomato 28, pumpkin 15" (56+36+28+15=135 ✓).
- Catatan perbaikan saat verifikasi: baris bonus pertama yang ditulis
  (`Season bonus: Tomato pays double · Next Autumn: Pumpkin ×2`) bertabrakan
  dengan teks "earned 908" di HUD — dipersingkat menjadi
  `Bonus: Tomato ×2 · Next Autumn: Pumpkin ×2`, lalu di-shoot ulang.
- Catatan tooling: server `serve.ts` (port 8123) sempat mati di tengah sesi
  (proses background exec tidak bertahan) — dihidupkan ulang sebagai sesi
  background `proc_9a27e84abb45`; re-shoot setelah itu berhasil.

## Status

SELESAI — siap bundle+submit top-level oleh parent.
- Tester independen (verifikasi ulang): **LAYAK SUBMIT** (TEST_REPORT.md v2).
- Sim-judge: **WORTH SUBMIT 1,00** (Gemini-lite; flash 429 ×3, DeepSeek
  timeout ×2 + remote-disconnect ×1 — lihat SIM_JUDGE_REPORT.md untuk
  kejujuran margin: NEW vs OLD +1,0; NEW vs REF +5,0 terinflasi k1 lintas
  genre; panel v1 DeepSeek duel vs REF SPLIT +0,5).
- Push: **SELESAI** — 11 file terverifikasi blob-SHA cocok; remote HEAD
  `90371121f2b8e4dd1afd7aaf95b6be943b919378` (2026-12-02T05:57:19Z).
- Kit check lokal: license_osi/entrypoint/competition_open/snapshot PASS;
  satu-satunya fail adalah transcripts_present (transkrip di-bundle parent
  top-level, seperti biasa).
