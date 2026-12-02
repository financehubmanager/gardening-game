# FIX REPORT — Season's Keep v3 (revisi R3, best-gardening-game-20261201-2200)

Revisi atas v2 yang ter-submit (01a2355b, klaim AF-7QYA8, R2 #553/5.501,
skor 56,3% — NAIK BESAR dari R1 #2.232/4.297, 49,2%). R3 cutoff 2 Des 23:00 WIB,
final 3 Des 05:00 WIB. Dikerjakan 2 Des 19:33–~20:00 WIB (sesi ini, setelah
bounty dibuka 2 Des 05:00 WIB — transcript gate aman).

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
lessons-learned.md) + **tetangga R2 ±5 dari rounds CLI** (data nyata bounty ini).

Apa yang dilakukan top entries:
- **Cover = momen klimaks padat sistem di tengah permainan**, bukan frame awal /
  title. CAKRAWALA v5 kalah karena cover frame START (skor 0, cincin 0/8).
- **Kepadatan sistem yang terlihat**: pemenang flight game menampilkan semua
  sistem sekaligus dalam satu frame dengan HUD yang tetap terbaca saat contact
  sheet mengecil.
- **Setiap sistem yang tidak tampil di screenshot = tidak ada bagi juri.**

Tetangga R2 ±5 (terverifikasi rounds CLI): field SANGAT rapat — #548 (563.922)
s.d. #558 (560.811) hanya selisih 3.111 poin (0,31 pp). Kita #553 (563.141):
781 poin di bawah #548, 740 di atas #554. Kenaikan skor kecil = naik ratusan
peringkat — tapi ke top-200 (heat final) masih jauh; target realistis v3:
naikkan skor, bukan janji top-200. Tetangga #558 kraken-li "Saltwind
Allotments" mengklaim 6 crops / 5 stages / 4 seasons / 6 market orders dalam
28 hari — lebih banyak sistem di atas kertas, tapi skornya DI BAWAH kita.
Jadi jumlah sistem saja bukan penentu; kualitas yang terlihat di frame yang
menentukan.

Di mana entry kita berbeda (kelemahan yang dibuktikan sim-judge v2 — NEW vs OLD
menang +1,0, tapi NEW vs REF-SQUALL-LINE-#1 TIDAK ADA BUKTI gap menutup di
k2/k3/k4; panel v1 DeepSeek pada duel yang sama SPLIT +0,5 dengan referensi
menang k2/k3/k4 di satu urutan: "far more systems and moment-to-moment
depth/density" (k2), "much more polished and responsive" (k3), "richer, more
distinctive illustrated look and denser UI" (k4)):
- **K2**: v2 sudah menampilkan jadwal panen + bonus musim, tapi tidak ada goal
  sisi permintaan — pemain hanya menanam untuk harga jual + bonus musim.
- **K3**: polish sudah ada (kursor tool, countdown), tidak ada celah besar —
  v3 tidak mengubah aturan lain.
- **K4**: bed READY sudah ber-sparkle + label emas, tapi tidak menonjol saat
  contact sheet mengecil; tidak ada dekorasi pembeda di margin.
- Revisi v3 menyerang ketiganya secara konkret (lihat §5).

## 4. Referensi GitHub BARU v3 (konsep saja — TIDAK pernah clone/copy kode)

v2 sudah punya 5 refs (Humanity, Cozy Farm Starter, sprite-garden,
lale-bahcesi, rsg-farming — lihat FIX_REPORT v2 di git history ff41668);
di bawah ini tambahan v3, tidak duplikasi:

- **Ianianwj/kaggriculture** (Kaggle farming-economy game, public repo):
  market orders — tiap turn pemain bisa mengajukan sampai
  `maxMarketOrdersPerTurn` (default 10) market actions ke pasar bersama;
  hasil panen dijual ke pasar dengan harga dinamis. Konsep dipakai:
  **permintaan pasar sebagai sisi ekonomi kedua** — bukan hanya harga jual
  tetap per tanaman; order harian dengan target + bonus.
- **malsy862/gnome-tavern** (MIT, Gno.land): quest board harian yang
  berotasi — 3 quest per hari tavern, ditarik deterministik dari pool 8
  (target serve / target per-item), papan sama untuk semua orang, reset saat
  hari berganti, klaim sekali. Konsep dipakai: **papan tugas harian
  deterministik (seeded RNG), progres terlihat, hadiah dibayar sekali saat
  terpenuhi** — pola yang sama dipakai market order v3 (1 order/hari dari
  RNG seeded, progres panen, bonus sekali).

## 5. Perubahan v3 (semua di `game/src/`, aturan gameplay lain TIDAK berubah)

1. **[K2 — TUAS UTAMA] Sistem market order harian** (`world.js`):
   - `state.order = { crop, need, have, bonus, done }`; `newOrder()` tiap
     `reset()` dan tiap `endDay()` (order kemarin yang tak terpenuhi hangus —
     satu order baru tiap hari, dari RNG seeded, tepat 3 draw/hari agar
     stream deterministik). Bonus = nilai jual order itu (`need × value`).
   - Panen tanaman order menambah `have`; saat `have ≥ need` → `done`,
     bonus masuk koin + `earned`, float `+<total> order!`, event baru
     `EVENT_ORDER = 512` (di-OR dengan `EVENT_HARVEST`).
   - **Tuning jumlah (perbaikan saat verifikasi):** `need` diskalakan ke
     jadwal tanaman — Radish 4–6, Lettuce 3–5, Tomato 2–4, Pumpkin 2–3 —
     karena order harian harus bisa dipenuhi pemain yang fokus menanam
     tanaman order dalam satu hari (radish matang 3 hari, pumpkin 9 hari).
     Versi awal (4–8 untuk semua tanaman) terbukti mustahil untuk tanaman
     lambat; diubah sebelum shoot final.
   - Strip order di panel kanan (`render.js` `drawPanel`, baris panen 22→20
     untuk memberi ruang; `PANEL.h` 444→452 di `config.js`): kotak krem
     `MARKET ORDER · <Crop> ×<need> → +<bonus>c` + progress bar +
     `<have>/<need>`; saat selesai berubah hijau
     `MARKET ORDER ✓ DONE +<bonus>c` + bar penuh. Baris klik beli benih
     (40px, `main.js`) TIDAK berubah — tidak ada perubahan input.
   - Staging (`shots.js`): cover menampilkan order setengah jalan
     (Tomato ×4 → +96c, 2/4 — 96c = nilai formula 4 × 24c); shot harvest
     menampilkan order terpenuhi (DONE +96c, 4/4). Shot start/end memakai
     order alami dari RNG (end: Tomato ×3 → +72c, 0/3).
2. **[K4] Glow emas di bed READY** (`render.js` `drawGarden`): bed dengan
   stage 3 digambar dengan `shadowBlur` + stroke emas — READY menonjol di
   contact sheet kecil. Sparkle + label READY yang sudah ada tetap.
3. **[K4] Dekorasi margin secukupnya** (`render.js` `drawDecorations`, baru):
   scarecrow di pojok kiri bawah (strip 24px, x 3–21, jauh dari toolbar),
   bunga liar di strip rumput bawah toolbar dan di celah 16px antara kebun
   dan toolbar, satu kupu-kupu (sayap mengepak mengikuti `time`; di shot
   `time` tetap 1.2 — deterministik). TIDAK menyentuh bed hero, panel,
   atau toolbar; interface tetap rapi.
4. **[K3]** Tidak ada perubahan aturan lain; pertumbuhan antar screenshot
   tetap terbaca (countdown v2 utuh).

Yang SUDAH ADA di v2 dan TIDAK dikerjakan ulang (terverifikasi ada di frame):
countdown panen tiap bed, hari panen di panel benih, bonus musim berikutnya
di HUD, kursor tool di tangan, 1 weed di cover (plot 17), moisture per bed
(droplet biru + tanah basah/kering), water tank 12/12 + bar.

## 6. Verifikasi

- `node --check` 8/8 file `game/src/*.js` LULUS (termasuk setelah tuning).
- **Simulasi order (bukti sistemnya nyata, bukan pajangan)** — harness
  `/tmp/order-sim/sim.mjs` (impor langsung `world.js`/`random.js`/`config.js`,
  autopilot 40 hari, seed 1–8): mixed (pola `shots.js`) menyelesaikan
  18/320 order (5,6%; per-seed 3,4,2,0,0,4,2,3), mean earned 3.288;
  fokus (isi semua bed kosong dengan tanaman order) menyelesaikan 30/320
  (9,4%; per-seed 4,4,7,2,3,2,3,5), mean earned 3.536 — vs baseline v2
  tanpa order 3.055 (seed 7). Mengejar order menaikkan penyelesaian ~70%
  relatif dan earned ~8%: pilihan nyata (tanam untuk order vs bonus musim),
  bukan angka yang tak tercapai. Jujur dicatat: order harian kadang
  kedaluwarsa tak terpenuhi (2 dari 8 seed mixed = 0/40) — itu desainnya
  (order baru tiap hari), dan strip selalu menampilkan order hari ini.
- Screenshot baru: `gardening-shoot.mjs` (CDP Chromium 1254, 1280×720,
  menunggu `window.__shotReady`, seed 7) — 4/4 shot; satu-satunya "error"
  log adalah favicon 404 (tidak ada favicon, tidak memengaruhi game).
- **Insiden tooling (ditemukan & diperbaiki saat shoot v3):** shoot pertama
  macet 7 menit tanpa output — Chrome 158 mengikat devtools ke `[::1]:9225`
  (IPv6 loopback saja), sementara skrip memakai `http://127.0.0.1:9225`
  (ECONNREFUSED). Perbaikan di `gardening-shoot.mjs` (DI LUAR repo):
  CDP HTTP memakai `localhost` (resolves ke ::1, terverifikasi 200) dan URL
  game memakai `http://127.0.0.1:8123` (serve.ts listen di 127.0.0.1).
  Probe membuktikan game TIDAK bermasalah: `__shotReady === true` di poll
  pertama, 0 exception, screenshot 1280×720. Setelah perbaikan, shoot
  `all` selesai 24 detik.
- Dimensi + ukuran screenshot akhir (terverifikasi `file` + PIL):
  1-play 113.251 byte, 2-start 86.697, 3-harvest 114.281, 4-end 83.955 —
  semua 1280×720, semua ≤256 KiB.
- Determinisme screenshot: re-shoot 1-play + 3-harvest → md5 IDENTIK dengan
  file di repo (`9f4195597828af8c17e261f9ca9e1700` /
  `976c5faa5ab34defcc11d6cb1c61ca9d`).
- `MAKEFUN_OUTPUT_DIR=out node main.ts` 3× → dossier md5 identik
  `c9122bdd0a651164a58bd4496e1fee29`; dossier 585.524 byte (< 1,5 MiB);
  cover 0; 9 source files, game 51.846 byte, screenshots 398.184 byte
  (gate: ≤993 file, ≤48 MiB). sha256 keempat gambar di dossier SAMA dengan
  sha256 file `screenshots/` (ALL MATCH).
- Verifikasi visual (dibaca sebagai gambar): cover menampilkan strip
  `MARKET ORDER · Tomato ×4 → +96c` + bar 2/4, 7 bed READY ber-glow emas,
  4 tahap (1 Seed / 3 Sprout / 6 Growing / 7 READY), 1 weed plot 17, kaleng
  di tangan, countdown + moisture + kalender + bonus musim + kedua
  inventory utuh (koin 620, earned 908, Day 16 of 40, Summer Day 6 of 10);
  harvest menampilkan `MARKET ORDER ✓ DONE +96c` + bar hijau penuh 4/4,
  13 READY ber-glow + basket di tangan (koin 716, earned 1.057, Day 20 of
  40, Summer Day 10 of 10); end menampilkan `You earned 3241 coins in 40
  days` (naik dari 3.055 di v2 — bonus order masuk), `Harvests: 135 crops —
  radish 56, lettuce 36, tomato 28, pumpkin 15` (56+36+28+15=135 ✓, split
  sama seperti v2 — ekonomi inti tak berubah), strip order alami
  `Tomato ×3 → +72c, 0/3`; start menampilkan order alami
  `Lettuce ×3 → +42c, 0/3` di balik overlay judul.
- Tidak ada fallback yang dipakai: ketiga item paket v3 selesai. Tidak ada
  execution-risk check / security notice yang muncul di langkah mana pun.

## Status

SELESAI — siap tester independen + sim-judge (vs v2 DAN vs
REF-SQUALL-LINE-#1) + push + bundle + submit top-level oleh parent.
Commit lokal saja (identitas budi-hertanto); JANGAN push dari sini.
