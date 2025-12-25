/* ======================== */
/* Nano Hand Full CSS       */
/* ======================== */

/* Body: qaranlıq, futuristik fon */
body {
    margin: 0;
    padding: 0;
    overflow: hidden;
    background: #000;
    font-family: 'Segoe UI', sans-serif;
}

/* Canvas: full ekran, z-index ilə overlay-lərdən arxada */
canvas#canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 1;
}

/* Video: gizli, yalnız MediaPipe işləsin */
video#video {
    display: none;
}

/* Nano hand label: futuristik yazı */
.nano-hand-label {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    color: #0ff;
    text-shadow: 0 0 10px #0ff, 0 0 20px #0ff, 0 0 30px #0ff;
    font-size: 1.5rem;
    font-weight: bold;
    z-index: 2;
}

/* Radial ambient glow: arxa plan üçün, nano vibe */
body::after {
    content: '';
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: radial-gradient(circle at center, rgba(0,255,150,0.1) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
}

/* Nano particle/glow efekti üçün */
.nano-hand-glow {
    position: absolute;
    border-radius: 50%;
    box-shadow: 0 0 15px #0ff, 0 0 30px #0ff, 0 0 45px #0ff;
    pointer-events: none;
    z-index: 3;
    transition: all 0.2s ease-in-out;
}

/* Mouse-over/hover glow (opsional, nano interaktiv vibe) */
.nano-hand-glow:hover {
    box-shadow: 0 0 20px #0ff, 0 0 40px #0ff, 0 0 60px #0ff;
}
