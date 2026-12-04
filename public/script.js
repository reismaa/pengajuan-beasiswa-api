
const form = document.getElementById("pengajuanForm");
const hasilValidasi = document.getElementById("hasilValidasi");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const button = form.querySelector("button[type='submit']");

    // Mengambil data dari formulir
    const dataPengajuan = {
        nama: document.getElementById("nama").value,
        nim: document.getElementById("nim").value,
        email: document.getElementById("email").value,
        programStudi: document.getElementById("programStudi").value,
        ipk: document.getElementById("ipk").value,
        alasan: document.getElementById("alasan").value
    };

    // Menampilkan status proses
    button.disabled = true;
    button.textContent = "Memeriksa data...";
    hasilValidasi.hidden = true;

    try {
        const response = await fetch("/api/pengajuan/validasi", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dataPengajuan)
        });

        const result = await response.json();

        hasilValidasi.hidden = false;

        if (response.ok && result.success) {
            hasilValidasi.className = "result success";
            hasilValidasi.innerHTML = `
                <strong>✓ Validasi Berhasil!</strong>
                <p>${result.message}</p>
                <p>Data formulir kamu sudah memenuhi ketentuan validasi.</p>
            `;
        } else {
            hasilValidasi.className = "result error";
            hasilValidasi.innerHTML = `
                <strong>✕ Validasi Gagal!</strong>
                <p>${result.message}</p>
                <ul>
                    ${result.errors.map(error => `<li>${error}</li>`).join("")}
                </ul>
            `;
        }
    } catch (error) {
        hasilValidasi.hidden = false;
        hasilValidasi.className = "result error";
        hasilValidasi.textContent =
            "Tidak dapat terhubung ke server. Pastikan server API sedang berjalan.";
    } finally {
        button.disabled = false;
        button.textContent = "Validasi Pengajuan";
    }
});
