# sistem Arsip Digital Berbasis OCR (Optical Character Recognition)

Sebuah aplikasi Full-Stack AI untuk mendigitalkan dokumen fisik menjadi data teks yang dapat dicari dengan cepat. Dibangun menggunakan **FastAPI**, **React (Vite & Tailwind CSS)**, dan **Tesseract OCR**.

## ✨ Fitur Utama

- **Ekstraksi Teks Otomatis (OCR):** Mengubah gambar dokumen (JPG/PNG) menjadi teks digital.
- **Pencarian Kilat (Search Engine):** Mencari dokumen lama hanya dengan mengetikkan kata kunci yang ada di dalam gambar.
- **Pratinjau Arsip:** Menampilkan kembali gambar dokumen asli beserta hasil ekstrak teksnya.
- **Manajemen Data:** Menghapus arsip yang tidak lagi relevan langsung dari antarmuka web.

## Tools yang Digunakan

- **Backend:** Python, FastAPI, Uvicorn
- **AI / Mesin Teks:** Pytesseract (Tesseract OCR Engine)
- **Database:** SQLite (Relational Database)
- **Frontend:** React.js (Vite), Tailwind CSS

## Cara Menjalankan Aplikasi Secara Lokal

### 1. Menjalankan Backend (FastAPI)

Pastikan kamu telah menginstal Python dan Tesseract OCR di komputermu.

```bash
# Install library yang dibutuhkan
pip install fastapi uvicorn pytesseract python-multipart pillow

# Jalankan server
uvicorn api-arsip:app --reload
```
