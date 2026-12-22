// ===== Video Perkenalan di Dashboard =====
(function () {
    const video = document.getElementById('videoPerkenalan');
    const tombol = document.getElementById('btnPlayVideo');
    if (!video || !tombol) return;
    const musik = document.getElementById('bgMusic');
    const sedangDiputar = () => !video.paused && !video.ended;

    function putar() {
        video.muted = false;
        video.play().catch(() => tombol.classList.remove('hidden'));
    }
    tombol.addEventListener('click', putar);

    video.addEventListener('play', () => {
        tombol.classList.add('hidden');
        if (typeof jedaMusikBackground === 'function') jedaMusikBackground();
    });
    function selesai() {
        tombol.classList.remove('hidden');
        if (typeof putarMusikBackground === 'function') putarMusikBackground();
    }
    video.addEventListener('pause', selesai);
    video.addEventListener('ended', selesai);

    // Musik latar tidak boleh menimpa suara video
    if (musik) {
        musik.addEventListener('play', () => { if (sedangDiputar()) musik.pause(); });
    }

    // Video otomatis berhenti saat pindah menu, logout, atau tab disembunyikan
    const pengamat = new MutationObserver(() => {
        const dashboard = document.getElementById('dashboard');
        const halaman = document.getElementById('dashboardPage');
        if (!dashboard.classList.contains('active') || halaman.classList.contains('hidden')) video.pause();
    });
    ['dashboard', 'dashboardPage'].forEach(id => {
        pengamat.observe(document.getElementById(id), { attributes: true, attributeFilter: ['class'] });
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });

    video.querySelector('source').addEventListener('error', () => {
        tombol.classList.add('hidden');
        document.getElementById('videoError').classList.remove('hidden');
    });
})();
