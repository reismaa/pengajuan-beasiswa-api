
const express = require("express");
const { validasiFormulir } = require("./controllers/pengajuanController");

const app = express();

// Middleware untuk membaca JSON
app.use(express.json());

// Endpoint validasi pengajuan beasiswa
app.post("/api/pengajuan/validasi", validasiFormulir);

// Menjalankan server
const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
