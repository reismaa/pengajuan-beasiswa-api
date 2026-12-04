
/**
 * Memvalidasi kelengkapan dan format data
 * formulir pengajuan beasiswa.
 */

function validatePengajuan(data) {
  const errors = [];

  // Validasi nama mahasiswa
  if (!data.nama || data.nama.trim() === "") {
    errors.push("Nama mahasiswa wajib diisi.");
  }

  // Validasi NIM
  if (!data.nim || data.nim.trim() === "") {
    errors.push("NIM wajib diisi.");
  }

  // Validasi email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.push("Format email tidak valid.");
  }

  // Validasi program studi
  if (!data.programStudi || data.programStudi.trim() === "") {
    errors.push("Program studi wajib diisi.");
  }

  // Validasi IPK
  const ipk = Number(data.ipk);

  if (
    data.ipk === undefined ||
    data.ipk === null ||
    data.ipk === "" ||
    !Number.isFinite(ipk) ||
    ipk < 3.5 ||
    ipk > 4
  ) {
    errors.push("IPK harus berupa angka antara 3.5 sampai 4.");
  }

  // Validasi alasan pengajuan
  if (!data.alasan || data.alasan.trim() === "") {
    errors.push("Alasan pengajuan wajib diisi.");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

module.exports = { validatePengajuan };
