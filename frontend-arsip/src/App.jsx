import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [pesanUpload, setPesanUpload] = useState("");
  const [keyword, setKeyword] = useState("");
  const [hasilCari, setHasilCari] = useState([]);

  const handleUpload = async () => {
    if (!file) {
      alert("Pilih file dulu, ya!");
      return;
    }
    setPesanUpload("Sedang memproses OCR... ⏳");
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload/", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setPesanUpload(`Sukses! Arsip ${data.filename} tersimpan. ✅`);
    } catch (error) {
      setPesanUpload("Gagal mengunggah file. Pastikan server API menyala!");
    }
  };

  const handleSearch = async () => {
    if (!keyword) return;
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/search/?keyword=${keyword}`,
      );
      const data = await response.json();
      setHasilCari(data.hasil);
    } catch (error) {
      alert("Gagal mencari data.");
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Yakin ingin menghapus arsip ini? Data tidak bisa dikembalikan.",
      )
    )
      return;

    try {
      const response = await fetch(`http://127.0.0.1:8000/delete/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setHasilCari(hasilCari.filter((item) => item.id !== id));
        alert("Arsip berhasil dihapus! 🗑️");
      }
    } catch (error) {
      alert("Gagal menghapus arsip.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-sans text-gray-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-700 tracking-tight">
            🗄️ Sistem Arsip Digital OCR
          </h1>
          <p className="text-gray-500 mt-2">
            Ubah tumpukan dokumen fisik menjadi data yang mudah dicari
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* --- KOTAK UPLOAD --- */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">
              📤 Unggah Arsip Baru
            </h2>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Pilih file gambar dokumen (JPG/PNG)
              </label>

              <input
                type="file"
                accept="image/*"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer mb-4"
                onChange={(e) => {
                  const fileYangDipilih = e.target.files[0];
                  setFile(fileYangDipilih);
                  if (fileYangDipilih) {
                    setPreviewUrl(URL.createObjectURL(fileYangDipilih));
                  } else {
                    setPreviewUrl(null);
                  }
                }}
              />

              {previewUrl && (
                <div className="mb-4 p-2 bg-gray-50 rounded-xl border border-gray-200">
                  <p className="text-xs text-center text-gray-400 mb-2">
                    Pratinjau Dokumen
                  </p>
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded-lg shadow-sm object-contain"
                  />
                </div>
              )}

              <button
                onClick={handleUpload}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Ekstrak Teks & Simpan
              </button>

              {pesanUpload && (
                <p className="mt-4 text-sm font-medium text-center text-emerald-600 bg-emerald-50 py-2 rounded-lg">
                  {pesanUpload}
                </p>
              )}
            </div>
          </div>

          {/* --- KOTAK PENCARIAN & HASIL--- */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">
              🔍 Cari Arsip
            </h2>

            <div className="flex gap-2 mt-4">
              <input
                type="text"
                placeholder="Ketik kata kunci (misal: Masjid, Ramadhan)..."
                className="flex-1 border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button
                onClick={handleSearch}
                className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md"
              >
                Cari
              </button>
            </div>

            {/* HASIL PENCARIAN */}
            <div className="mt-6 max-h-[500px] overflow-y-auto pr-2 space-y-4">
              {hasilCari.length === 0 ? (
                <div className="text-center text-gray-400 mt-10 text-sm">
                  Belum ada hasil pencarian.
                </div>
              ) : (
                hasilCari.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 p-4 rounded-xl border-l-4 border-blue-500 shadow-sm hover:shadow-md transition relative group"
                  >
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="absolute top-3 right-3 text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition opacity-0 group-hover:opacity-100"
                      title="Hapus Arsip"
                    >
                      🗑️
                    </button>

                    {/* TAMPILKAN GAMBAR ASLI DARI BACKEND */}
                    <div className="mb-4 bg-white p-2 rounded border border-gray-200">
                      <img
                        src={`http://127.0.0.1:8000/gambar_asli/${item.nama_file}`}
                        alt={item.nama_file}
                        className="max-h-40 w-auto rounded object-contain mx-auto"
                        onError={(e) => (e.target.style.display = "none")}
                      />
                    </div>

                    <strong className="text-blue-800 flex items-center gap-2 pr-10">
                      📄 {item.nama_file}
                    </strong>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed italic">
                      "... {item.cuplikan_teks.substring(0, 150)} ..."
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
