
# Dokumentasi API Pengajuan Beasiswa

## 1. Deskripsi

API Pengajuan Beasiswa merupakan layanan untuk
memvalidasi kelengkapan dan format data formulir
pengajuan beasiswa mahasiswa.

Fitur ini mengacu pada kebutuhan fungsional FR-05
dalam dokumen SRS Pengajuan Beasiswa.

## 2. Endpoint

| Informasi | Keterangan |
|---|---|
| Method | POST |
| Endpoint | /api/pengajuan/validasi |
| Content-Type | application/json |
| Fungsi | Validasi formulir pengajuan |

## 3. Request Body

Contoh data yang dikirim:

```json
{
  "nama": "Reisma",
  "nim": "2341760001",
  "email": "reisma@gmail.com",
  "programStudi": "Sistem Informasi Bisnis",
  "ipk": 3.8,
  "alasan": "Memenuhi persyaratan beasiswa"
}
```

## 4. Aturan Validasi

| Field | Aturan |
|---|---|
| nama | Wajib diisi |
| nim | Wajib diisi |
| email | Format email harus valid |
| programStudi | Wajib diisi |
| ipk | Angka antara 0 sampai 4 |
| alasan | Wajib diisi |

## 5. Response Berhasil

HTTP Status: 200 OK

```json
{
  "success": true,
  "message": "Formulir pengajuan beasiswa berhasil divalidasi.",
  "data": {
    "valid": true,
    "errors": []
  }
}
```

## 6. Response Gagal

HTTP Status: 400 Bad Request

```json
{
  "success": false,
  "message": "Validasi formulir gagal.",
  "errors": [
    "Nama mahasiswa wajib diisi.",
    "Format email tidak valid."
  ]
}
```

## 7. Pengujian

API telah diuji menggunakan PowerShell dengan dua skenario:

1. Data lengkap dan valid menghasilkan HTTP 200.
2. Data tidak valid menghasilkan HTTP 400
   beserta pesan kesalahan.
