# SIM-JUDGE REPORT — best-gardening-game-20261201-2200

- Model proxy: deepseek/deepseek-v4.1-flash:free (deepseek; BUKAN juri asli z-ai/glm-5.3-flash — sinyal RELATIF, bukan prediksi rank)
- NEW: /home/hatch/workspace/makefun/gardening-game
- OLD: /tmp/gardening-v2-old
- REF: REF-SQUALL-LINE-#1 — known result: Flight game FINAL #1 (kiencx, SQUALL LINE), judge win rate 91.05% (42W-0L), $100 prize — top rank published 28 Nov 2026
- Panggilan deepseek: 4 (max 8/run) | token total: 16283
- Panel win rate NEW: 1.00 (2.0/2 duel)

## Verdict: WORTH SUBMIT

new beats old and wins a majority of the panel; submit, then keep the reasons below for the next round

## Duel vs TOP RANK — hasil wajib (aturan berdiri 2 Des 2026 07:22 WIB)

- **NEW (v3) MENANG vs REF-SQUALL-LINE-#1 (flight game final #1, kiencx, judge win rate 91,05%, 42W-0L), margin rata-rata +4,0** (call1 +5, call2 +3), kriteria penentu **k1** di kedua panggilan, gap skor +4,0 dari 5.
- **JUJUR: margin ini TERINFLASI k1 lintas genre dan TIDAK BOLEH dibaca sebagai "v3 setara/lebih baik dari top rank".** Referensi adalah flight game — ia kalah k1 otomatis karena bukan game berkebun ("An entry that is not a playable game loses to one that is"), dan karena k1 memutuskan duluan, k2–k5 ikut jatuh ke NEW di kedua panggilan. Sinyal yang bermakna dari duel ini BUKAN +4,0-nya, melainkan: (a) v3 lolos k1 dengan jelas sebagai game berkebun lengkap di mata model, dan (b) tidak ada kriteria di mana referensi top rank (yang kepadatan/polish-nya jauh di atas kita) mengalahkan v3 — tapi itu karena k1 menutupi perbandingan k2–k4, bukan karena v3 benar-benar mengungguli polish Squall Line.
- Sinyal bermakna sesungguhnya adalah **duel NEW vs OLD (+1,5)** dan kriteria k2/k3/k4 di dalamnya (lihat bawah).

## Apakah v3 terbukti lebih baik dari v2? — YA, tapi tipis dan satu jalur saja

- **Duel NEW vs OLD: NEW menang, margin rata-rata +1,5** (call1 +1, deciding k1; call2 +2, deciding k2). Panel win rate 1,00 → WORTH SUBMIT.
- **Serangan k2 (market order) TERLIHAT dan berhasil:** di call2 (urutan OLD-first), model memutuskan lewat **k2** — "B visibly adds a market-order panel, giving an extra economic choice and more depth". Itu tepat sasaran revisi v3 (sistem market order harian). Di call1 model menyebut kedua entry "visually and structurally identical" dan NEW menang hanya lewat tiebreak wajib tanpa-seri (margin +1) — jadi **+1,0 dari call1 pada dasarnya seri yang dipaksa**, bukan kemenangan nyata.
- **Serangan k3/k4 (glow emas READY + dekorasi margin) TIDAK TERDETEKSI:** k3 dan k4 seri (tie) di KEDUA panggilan NEW vs OLD. Glow + scarecrow/bunga/kupu-kupu tidak teregistrasi model pada skala contact sheet (cover 768×480, sisanya sel 140px) — atau memang terlalu halus untuk membedakan. Bila glow/dekorasi dimaksudkan sebagai pembeda k3/k4, bukti sim-judge: **tidak terbukti**.
- **Konteks panel sebelumnya (untuk kejujuran skor):**
  - Panel v1 (DeepSeek): duel vs REF **SPLIT +0,5**, referensi menang k2/k3/k4 di satu urutan — saat itu v1 belum punya market order.
  - Panel v2 (gemini-lite, pendiskriminasi visual LEMAH — verdictnya tidak bisa dipercaya penuh): NEW vs OLD +1,0; NEW vs REF +5,0 terinflasi.
  - Panel v3 ini (DeepSeek): NEW vs OLD **+1,5** (naik tipis dari +1,0 v2, dengan alasan k2 yang kini konkret, bukan tiebreak semata) dan NEW vs REF **+4,0** (turun dari +5,0 v2 — tapi keduanya terinflasi k1 lintas genre, jadi perbandingan antar-panel di duel ref tidak bermakna).
- **Kesimpulan jujur:** v3 lebih baik dari v2 **satu langkah terukur di k2** (market order terlihat di screenshot). Tidak ada bukti perbaikan k3/k4. Tidak ada bukti v3 mendekati kualitas top rank lintas genre — duel ref tidak mengukur itu karena k1 menutupi semuanya.

## Provider & biaya

- **Gemini gemini-3.5-flash GAGAL: HTTP 503, retry habis** — panel primer tidak jalan, padahal parent memverifikasi Gemini pulih 2 Des 16:18 WIB. Sesuai perintah berdiri user ("jika model gemini error, coba ganti model yang lainnya"), panel dijalankan ulang penuh di **DeepSeek (Sandbase, deepseek/deepseek-v4.1-flash:free, tanpa max_tokens)**.
- **Panel ini = opini kedua DeepSeek, BUKAN verdict Gemini.** Kalibrasi TIDAK mentransfer antar provider (SKILL.md): DeepSeek baru kalibrasi 2/2 awal (29 Nov) dan verdict-nya opini kedua/cadangan, bukan pengganti verdict Gemini. Bila Gemini pulih sebelum cutoff R3 (23:00 WIB), panel ulang di Gemini akan memperkuat/mengoreksi verdict ini — tapi tidak wajib sebelum submit karena tester sudah LAYAK SUBMIT dan panel DeepSeek konsisten menang di kedua urutan.
- Panggilan: **4 (2 duel × 2 urutan, dalam batas 8/run)** | token total: **16.283** (NEW vs OLD 8.066; NEW vs REF 8.217) | temperature 0, tanpa seri.
- Metodologi OLD: v2 diambil dari git commit `ff41668` (`git show`, working tree tidak diubah) — 4 screenshot `1-play/2-start/3-harvest/4-end.jpg`. Commit itu tidak menyimpan dossier; dossier v2 disalin dari v3 (`out/dossier.json`) karena dossier byte-identical antar v2–v3 (sesuai brief tugas).

## Duel

### NEW vs OLD

- call order NEW-first: winner NEW margin +1, deciding criterion #1; reason: The entries are visually and structurally identical; A wins only by the required non-tie tiebreak.
  - k1: tie — Both show the same complete gardening game with beds, tools, inventory, and calendar.
  - k2: tie — Both show the same crop variety, water tank, market order, and season/day progression.
  - k3: tie — Both show the same immediate tool feedback and clear day/end screens.
  - k4: tie — Both share the same original garden palette and tidy interface.
  - k5: tie — Both outlines show the same modular source split.
- call order OLD-first: winner NEW margin +2, deciding criterion #2; reason: The entries are otherwise visually identical, but B shows a market-order panel that adds a visible layer of economic choice and depth.
  - k1: tie — Both show a complete gardening game with beds, crops, watering can, inventory, and calendar.
  - k2: B — B visibly adds a market-order panel, giving an extra economic choice and more depth.
  - k3: tie — Both show the same immediate tool interface and clean day-end flow.
  - k4: tie — Both share the same original garden palette, recognizable plants, and tidy layout.
  - k5: tie — The outlines show identical clear file separation by job.
- **hasil duel: NEW (avg margin +1.5)**

### NEW vs REF-SQUALL-LINE-#1

- call order NEW-first: winner NEW margin +5, deciding criterion #1; reason: A satisfies the core gardening-game requirement with visible beds, crops, tools, inventory, and calendar, while B is a polished flight game and therefore fails criterion 1.
  - k1: A — A is visibly a complete gardening game with beds, growth stages, watering can, inventory, and calendar; B is a flight game.
  - k2: A — A shows crop timing, water carryover, market orders, and seasonal choices; B has no gardening depth.
  - k3: A — A shows clear planting, watering, harvesting, and day-end flow; B's polish is for flight, not gardening actions.
  - k4: A — A has a distinct garden palette and recognizable crop stages; B is polished but not a garden.
  - k5: A — A's outline shows source split into clear game-specific files; B's source is withheld.
- call order REF-SQUALL-LINE-#1-first: winner NEW margin +3, deciding criterion #1; reason: B is the only entry that satisfies the core requirement of a complete gardening game, with visible crops, watering, inventory, and season calendar. A is a polished flight game, so it cannot meet criterion 1 despite its density.
  - k1: B — B is a complete playable gardening game with beds, tools, inventory, and calendar; A is a flight game.
  - k2: B — B shows varied crop timers, carried water, and market orders; A's depth is flight-based, not gardening.
  - k3: B — B shows immediate tool feedback, visible growth stages, and a clean day-end flow; A is polished but not a garden.
  - k4: B — B has a coherent garden palette and readable plant stages; A is a dense flight-sim interface.
  - k5: B — B's source is split into clear modules; A's source is withheld and cannot be assessed.
- **hasil duel: NEW (avg margin +4.0)**

## Framing yang direplikasi (RULES.txt kit, dossier-view/v1)

- Contact sheet: cover di atas muat 768x480, sisanya sebaris di bawah di sel kecil (140px), tidak pernah diperbesar; satu JPEG per entry.
- Outline: outline.txt bila ada, else teks dossier.json dipotong ~3.500 karakter, else daftar file + deklarasi pertama.
- Duel: tanpa seri, margin 1-5, 2 panggilan (dua urutan), skor = rata-rata; kriteria pertama yang berbeda memutuskan kecuali kriteria berikut berbeda jauh lebih besar.

## Batasan jujur

- Model proxy (deepseek) seleranya BERBEDA dari juri asli (GLM-5.3-flash). Sim mengukur 'apakah revisi mengalahkan versi lama / referensi DI MATA MODEL INI', bukan rank asli.
- 4 anchor house tidak diketahui (screenshot/dossier mereka tidak tersedia), jadi tidak ada kalibrasi win rate absolut.
- Dinamika playoff/Swiss (Thankful: 3 game Swiss tidak cukup masuk playoff) tidak bisa disimulasikan dari duel.
- 1-2 duel per pasangan = sampel kecil; ulangi panel bila hasilnya split/imbang sebelum mengambil keputusan submit.