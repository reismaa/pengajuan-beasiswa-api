
const { validatePengajuan } = require("../validators/pengajuanValidator");

function validasiFormulir(req, res) {
  const data = req.body || {};

  const result = validatePengajuan(data);

  if (!result.valid) {
    return res.status(400).json({
      success: false,
      message: "Validasi formulir gagal.",
      errors: result.errors
    });
  }

  return res.status(200).json({
    success: true,
    message: "Formulir pengajuan beasiswa berhasil divalidasi.",
    data: result
  });
}

module.exports = { validasiFormulir };
