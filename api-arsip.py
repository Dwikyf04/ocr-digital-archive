import sqlite3
import fastapi
import pytesseract
import io
import os
from PIL import Image
import sqlite3
from typing import Union
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, File, UploadFile, APIRouter
from fastapi.staticfiles import StaticFiles
import sqlite3
import pytesseract
import io
import os 
from PIL import Image
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles 

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("koleksi_gambar", exist_ok=True)


app.mount("/gambar_asli", StaticFiles(directory="koleksi_gambar"), name="gambar_asli")

def setup_db():
    conn = sqlite3.connect('database_arsip.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS KOLEKSI_ARSIP (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nama_file TEXT NOT NULL,
            teks_hasil_ocr TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

setup_db()

@app.post("/upload/")
def extract_text_from_image(image: UploadFile = File(...)):
    path_to_tesseract = r"C:\Users\dwiky\AppData\Local\Programs\Tesseract-OCR\tesseract.exe"
    pytesseract.pytesseract.tesseract_cmd = path_to_tesseract
    
    isi_file = image.file.read()
    

    lokasi_simpan = f"koleksi_gambar/{image.filename}"
    with open(lokasi_simpan, "wb") as file_tujuan:
        file_tujuan.write(isi_file)

    img = Image.open(io.BytesIO(isi_file))
    text = pytesseract.image_to_string(img)
    
    conn = sqlite3.connect('database_arsip.db')
    cursor = conn.cursor()
    INSERT_QUERY = "INSERT INTO KOLEKSI_ARSIP (nama_file, teks_hasil_ocr) VALUES (?, ?)"
    cursor.execute(INSERT_QUERY, (image.filename, text)) 
    conn.commit()
    conn.close()
    
    return {
        "status": "Sukses",
        "filename": image.filename,
        "text": text
    }

@app.get("/search/")
def search_document(keyword: str):
    conn = sqlite3.connect('database_arsip.db')
    cursor = conn.cursor()
    
    # KITA TAMBAHKAN 'id' DI DALAM SELECT
    query = "SELECT id, nama_file, teks_hasil_ocr FROM KOLEKSI_ARSIP WHERE teks_hasil_ocr LIKE ?"
    cursor.execute(query, ('%' + keyword + '%',))
    results = cursor.fetchall()
    conn.close()
    
    daftar_hasil = []
    for baris in results:
        daftar_hasil.append({
            "id": baris[0],         
            "nama_file": baris[1],
            "cuplikan_teks": baris[2]
        })
        
    return {
        "keyword_dicari": keyword, 
        "jumlah_ditemukan": len(daftar_hasil), 
        "hasil": daftar_hasil
    }

@app.delete("/delete/{doc_id}")
def delete_document(doc_id: int):
    conn = sqlite3.connect('database_arsip.db')
    cursor = conn.cursor()
    

    cursor.execute("DELETE FROM KOLEKSI_ARSIP WHERE id = ?", (doc_id,))
    conn.commit()
    conn.close()
    
    return {"message": f"Arsip dengan ID {doc_id} berhasil dihapus"}
# img.show()