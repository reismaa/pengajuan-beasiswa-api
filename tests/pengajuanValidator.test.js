
const { validatePengajuan } = require("../src/validators/pengajuanValidator");

describe("Pengujian Validasi Formulir Pengajuan Beasiswa", () => {

  // Test 1: Semua data valid
  test("TC-01: Data formulir lengkap dan valid", () => {
    const data = {
      nama: "Reisma",
      nim: "2341760001",
      email: "reisma@gmail.com",
      programStudi: "Sistem Informasi Bisnis",
      ipk: 3.8,
      alasan: "Memenuhi persyaratan beasiswa"
    };

    const result = validatePengajuan(data);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  // Test 2: Data wajib kosong
  test("TC-02: Formulir memiliki data wajib yang kosong", () => {
    const data = {
      nama: "",
      nim: "",
      email: "reisma@gmail.com",
      programStudi: "Sistem Informasi Bisnis",
      ipk: 3.8,
      alasan: "Memenuhi persyaratan beasiswa"
    };

    const result = validatePengajuan(data);

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Nama mahasiswa wajib diisi.");
    expect(result.errors).toContain("NIM wajib diisi.");
  });

  // Test 3: Format email tidak valid
  test("TC-03: Format email tidak valid", () => {
    const data = {
      nama: "Reisma",
      nim: "2341760001",
      email: "reisma-email",
      programStudi: "Sistem Informasi Bisnis",
      ipk: 3.8,
      alasan: "Memenuhi persyaratan beasiswa"
    };

    const result = validatePengajuan(data);

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Format email tidak valid.");
  });

  // Test 4: IPK melebihi batas maksimal
  test("TC-04: IPK melebihi batas maksimal", () => {
    const data = {
      nama: "Reisma",
      nim: "2341760001",
      email: "reisma@gmail.com",
      programStudi: "Sistem Informasi Bisnis",
      ipk: 4.5,
      alasan: "Memenuhi persyaratan beasiswa"
    };

    const result = validatePengajuan(data);

    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "IPK harus berupa angka antara 3.5 sampai 4."
    );
  });

  // Test 5: IPK kurang dari batas minimal
  test("TC-05: IPK kurang dari 3.5 ditolak", () => {
    const data = {
      nama: "Reisma",
      nim: "2341760001",
      email: "reisma@gmail.com",
      programStudi: "Sistem Informasi Bisnis",
      ipk: 3.49,
      alasan: "Memenuhi persyaratan beasiswa"
    };

    const result = validatePengajuan(data);

    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "IPK harus berupa angka antara 3.5 sampai 4."
    );
  });

  // Test 6: IPK tepat pada batas minimal
  test("TC-06: IPK tepat 3.5 diterima", () => {
    const data = {
      nama: "Reisma",
      nim: "2341760001",
      email: "reisma@gmail.com",
      programStudi: "Sistem Informasi Bisnis",
      ipk: 3.5,
      alasan: "Memenuhi persyaratan beasiswa"
    };

    const result = validatePengajuan(data);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

});
