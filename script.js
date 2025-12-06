async function processDownload() {
    const url = document.getElementById('urlInput').value;
    const resultDiv = document.getElementById('result');
    
    // --- 1. Validasi Input ---
    if (!url) {
        resultDiv.innerHTML = '<p style="color:red;">⚠️ URL wajib diisi!</p>';
        return; 
    }

    resultDiv.innerHTML = '<p style="color:#00bcd4;">⏳ Sedang meminta data ke server API...</p>';

    // =========================================================
    // !!! DATA PENTING SUDAH DIISI DARI AKUN KAMU !!!
    // =========================================================
    
    const API_ENDPOINT = 'https://social-download-all-in-one.p.rapidapi.com/v1/social/autolink'; 
    const API_KEY = '72e95db755msh68ceb913d9fbd68p1e7769jsn1e0dbc2a094f'; // KEY RAHASIA KAMU
    const API_HOST = 'social-download-all-in-one.p.rapidapi.com'; 

    try {
        // --- 2. Panggilan API (Fetch) ---
        // Menggunakan method POST untuk mengirim URL di body
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: { 
                'X-RapidAPI-Key': API_KEY,
                'X-RapidAPI-Host': API_HOST,
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({ url: url }) // Kirim link yang diinput user
        });

        if (!response.ok) {
            // Jika ada masalah koneksi (e.g., Error 401: Key salah, 403: Quota habis)
            throw new Error(`Gagal terhubung ke API. Cek status: ${response.status}. Mungkin Quota habis atau Key salah.`);
        }

        const data = await response.json(); 

        // =========================================================
        // !!! 3. EKSTRAKSI LINK DOWNLOAD !!!
        // Berdasarkan dokumentasi Social Download All In One, link ada di data.result.video_url
        // =========================================================
        
        const downloadLink = data.result?.video_url || data.result?.audio_url; 
        const platform = data.platform || 'Platform tidak diketahui';
        
        if (downloadLink && downloadLink.includes('http')) {
             // --- 4. Tampilkan Hasil Sukses ---
             resultDiv.innerHTML = `
                <p style="color:#4CAF50;">✅ Video siap! (<span style="text-transform: capitalize;">${platform}</span>)</p>
                <a href="${downloadLink}" download target="_blank">
                    Download File MP4/MP3
                </a>
                <video controls style="width:100%; max-width: 350px; margin-top: 15px;" src="${downloadLink}"></video>
            `;
        } else {
             // Jika link tidak ditemukan di respons
             throw new Error("Link download tidak ditemukan. Cek apakah link sosmed kamu bersifat publik.");
        }

    } catch (error) {
        // --- 5. Tampilkan Pesan Error ---
        console.error("Kesalahan proses:", error);
        resultDiv.innerHTML = `<p style="color:red;">❌ Error: ${error.message}. Periksa koneksi atau kuota API kamu!</p>`;
    }
}
