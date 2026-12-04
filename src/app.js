
const express = require("express");
const path = require("path");
const { validasiFormulir } = require("./controllers/pengajuanController");

const app = express();

// Middleware untuk membaca JSON
app.use(express.json());

// Menampilkan halaman frontend dari folder public
app.use(express.static(path.join(__dirname, "../public")));

// Endpoint API validasi pengajuan
app.post("/api/pengajuan/validasi", validasiFormulir);

const PORT = 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;
