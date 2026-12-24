# DapurSirkular — Layanan kepatuhan dan pemanfaatan limbah SPPG

**Live Demo (GitHub Pages):** [https://mahdifarras.github.io/dapursirkular/](https://mahdifarras.github.io/dapursirkular/)

Purwarupa dasbor kepatuhan, simulator sensor peringatan dini, formulir inspeksi lapangan berprotokol K3, dan buku besar ketertelusuran limbah untuk dapur Makan Bergizi Gratis (SPPG) — diajukan pada **Sustainable Industry Hack 2026** (*Track 5: Circular Business Innovation*), Science and Technology Park (STP) UPN "Veteran" Jawa Timur.

## Modul Utama
1. **Ikhtisar & Sensor Peringatan Dini (IoT 5–12V DC)**
   - Pemantauan ketebalan lapisan lemak *grease trap* (ambang peringatan dini `8,0 cm`), pH, dan kekeruhan *outlet* IPAL (NTU) pada 3 dapur pilot koridor Surabaya–Sidoarjo–Gresik.
   - Simulasi skenario uji (*Pasca-kuras*, *Waspada H-2*, *Ambang kritis*) dan perekaman log pengujian sensor untuk dokumentasi purwarupa TKT 3.
2. **Inspeksi Lapangan & Keselamatan Kerja (K3)**
   - Formulir pencatatan pengurasan *grease trap* terjadwal di luar jam produksi makanan beserta verifikasi wajib 4 protokol APD K3.
3. **Ketertelusuran Waste-to-Value**
   - Pencatatan *chain of custody* per *batch* penyaluran sisa pangan (20–30 kg/SPPG/hari) ke pembudidaya maggot BSF dan minyak jelantah (acuan Rp7.000/liter) ke pengumpul biofuel berizin, lengkap dengan ekspor CSV.
4. **Laporan Kepatuhan Otomatis (Peraturan BGN No. 1/2026)**
   - Dokumen evaluasi 5 parameter baku mutu efluen IPAL (*Kepmen LH No. 2760/2026*) dan rekapitulasi limbah yang siap dicetak/disimpan sebagai PDF A4.
5. **Kalkulator Dampak Sirkular & Business Model Canvas**
   - Simulasi proteksi insentif operasional SPPG (Rp6.000.000/hari), pengalihan sampah organik TPA, perbandingan penyedia, dan 9 blok BMC.

## Menjalankan Secara Lokal
```bash
python -m http.server 8088
```
Lalu buka `http://localhost:8088`.

---
**Tim harus juara** — Ketua Tim: Mahdi Farras Madani (S1 Manajemen Bisnis, Institut Teknologi Sepuluh Nopember)  
UI craft adapted with [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`), CC BY 4.0.
