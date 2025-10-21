// Database Global: Harus ditempatkan paling atas agar semua fungsi bisa mengaksesnya.
const dataTanaman = {
    '90': { // Padi
        nama: 'Padi',
        pupuk: [
            'Hari ke-7: Urea/Nitrogen (N) tinggi (Fase Anakan).',
            'Hari ke-30: NPK Seimbang (misal 15-15-15) (Fase Pertumbuhan Batang).',
            'Hari ke-60: Pupuk Fosfor (P) dan Kalium (K) tinggi (Fase Pengisian Bulir).'
        ],
        iklimWaspada: [11, 0, 1], // 11=Nov, 0=Des, 1=Jan (Hujan tinggi)
        iklimDetail: 'risiko banjir, hama, dan jamur tinggi akibat kelembaban.'
    },
    '75': { // Jagung
        nama: 'Jagung',
        pupuk: [
            'Hari ke-10: Urea (N) tinggi di masa awal.',
            'Hari ke-30: NPK untuk menjaga pertumbuhan.',
            'Hari ke-50: Tambahan Kalium (K) untuk pengisian tongkol.'
        ],
        iklimWaspada: [6, 7, 8], // 6=Jul, 7=Agus, 8=Sep (Kemarau, butuh air)
        iklimDetail: 'risiko kekeringan parah. Pastikan sumber air/irigasi tersedia.'
    },
    '45': { // Cabai Rawit (Panen pertama)
        nama: 'Cabai Rawit',
        pupuk: [
            'Minggu 1: NPK awal untuk adaptasi.',
            'Minggu 3: Fokus Kalsium/Kalium untuk batang kuat.',
            'Minggu 6-Dst: Pupuk seimbang untuk panen berkelanjutan.'
        ],
        iklimWaspada: [10, 11], // 10=Okt, 11=Nov (Rawan Hujan Deras)
        iklimDetail: 'risiko layu dan jamur karena kelembaban tinggi.'
    },
    '30': { // Sawi
        nama: 'Sawi',
        pupuk: [
            'Hari ke-3: Pupuk Daun (Nitrogen) dosis rendah.',
            'Hari ke-15: Tambahan Nitrogen agar daun lebar dan segar (masa vegetatif cepat).'
        ],
        iklimWaspada: [1, 11], // 1=Jan, 11=Nov (Kelembaban tinggi)
        iklimDetail: 'risiko busuk daun dan gagal panen karena kelembaban tinggi.'
    }
};

// --- INISIASI FUNGSI SETELAH DOM SIAP ---
document.addEventListener('DOMContentLoaded', function() {
    
    const hitungBtn = document.getElementById('hitung-btn');

    if (hitungBtn) {
        hitungBtn.addEventListener('click', function(event) {
            // Mencegah aksi default tombol (misalnya refresh halaman jika di dalam form)
            event.preventDefault(); 
            
            // 1. Ambil Elemen & Nilai Input
            const tglMulaiInput = document.getElementById('tanggal-mulai').value;
            const lamaTanamHari = document.getElementById('tanaman-pilih').value; 
            
            // Elemen Output
            const hasilBox = document.getElementById('hasil-rekomendasi');
            const iklimWarning = document.getElementById('iklim-warning');
            const pupukList = document.getElementById('pupuk-list');
            
            // Reset tampilan & error message
            hasilBox.classList.add('hidden');
            iklimWarning.textContent = '';
            iklimWarning.classList.remove('alert-red');
            iklimWarning.style.backgroundColor = ''; 
            pupukList.innerHTML = ''; 
            
            // 2. Validasi Input Awal
            if (!tglMulaiInput || !lamaTanamHari) {
                iklimWarning.textContent = "❌ ERROR: Mohon lengkapi Tanggal Rencana Tanam dan Pilih Komoditas. Data ini wajib diisi.";
                iklimWarning.classList.add('alert-red');
                hasilBox.classList.remove('hidden'); 
                return;
            }

            // DataPilihan dapat diakses karena dataTanaman bersifat Global
            const dataPilihan = dataTanaman[lamaTanamHari];
            const hariTanam = parseInt(lamaTanamHari);

            // 3. Perhitungan Tanggal Panen
            const tanggalMulai = new Date(tglMulaiInput.replace(/-/g, '/')); 
            const milidetikPerHari = 24 * 60 * 60 * 1000;
            
            const tglPanenMilidetik = tanggalMulai.getTime() + (hariTanam * milidetikPerHari);
            const tanggalPanen = new Date(tglPanenMilidetik);

            const opsiFormat = { year: 'numeric', month: 'long', day: 'numeric' };
            const tglPanenFormatted = tanggalPanen.toLocaleDateString('id-ID', opsiFormat);

            // Tampilkan hasil
            document.getElementById('tgl-panen').textContent = tglPanenFormatted;
            hasilBox.classList.remove('hidden'); 

            // 4. Logika Peringatan Iklim (Poin Paling Berguna untuk Orang Awam)
            const bulanPanenIndex = tanggalPanen.getMonth(); 

            if (dataPilihan.iklimWaspada.includes(bulanPanenIndex)) {
                const bulanWaspada = tanggalPanen.toLocaleDateString('id-ID', { month: 'long' });
                iklimWarning.textContent = `⚠️ PERINGATAN RISIKO TINGGI! Panen jatuh di bulan **${bulanWaspada}**. Harap waspada, karena ${dataPilihan.iklimDetail}`;
                iklimWarning.classList.add('alert-red');
            } else {
                iklimWarning.textContent = `✅ Jadwal panen terlihat aman berdasarkan data iklim standar. Pantau terus prakiraan cuaca lokal untuk hasil terbaik.`;
                iklimWarning.style.backgroundColor = '#d4edda'; 
                iklimWarning.style.color = '#155724';
                iklimWarning.style.border = '1px solid #c3e6cb';
            }

            // 5. Rekomendasi Pemupukan Dinamis
            dataPilihan.pupuk.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                pupukList.appendChild(li);
            });
        });
    } else {
        console.error("Error FATAL: Tombol 'hitung-btn' tidak ditemukan di HTML.");
    }
}); // Penutup DOMContentLoaded