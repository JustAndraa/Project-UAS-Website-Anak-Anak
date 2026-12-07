/* ==========================================================================
   Taman Pintar - Logika Kanvas 2-Layer Mewarnai Gambar
   ========================================================================== */
(function () {
  const canvas = document.getElementById('draw-canvas');
  const ctx = canvas.getContext('2d');
  const sketchOverlay = document.getElementById('sketch-overlay');

  const brushBtn = document.getElementById('brush-btn');
  const eraserBtn = document.getElementById('eraser-btn');
  const resetBtn = document.getElementById('reset-btn');
  const saveBtn = document.getElementById('save-btn');
  const sketchButtons = document.querySelectorAll('.sketch-thumb');
  const sizeButtons = document.querySelectorAll('.size-btn');
  const colorSwatches = document.querySelectorAll('.swatch');

  let isDrawing = false;
  let currentColor = '#FF3B30';
  let currentSize = 22;
  let isEraser = false;
  let lastPoint = null;

  function fillCanvasWhite() {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function getCanvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  function drawStroke(from, to) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = currentSize;
    ctx.strokeStyle = isEraser ? '#FFFFFF' : currentColor;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  }

  function handlePointerDown(event) {
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    isDrawing = true;
    lastPoint = getCanvasPoint(event);
    drawStroke(lastPoint, lastPoint);
  }

  function handlePointerMove(event) {
    if (!isDrawing || !lastPoint) return;
    event.preventDefault();
    const nextPoint = getCanvasPoint(event);
    drawStroke(lastPoint, nextPoint);
    lastPoint = nextPoint;
  }

  function handlePointerUp(event) {
    if (!isDrawing) return;
    isDrawing = false;
    lastPoint = null;
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
  }

  function setActiveTool(eraserMode) {
    isEraser = eraserMode;
    brushBtn.classList.toggle('is-active', !eraserMode);
    eraserBtn.classList.toggle('is-active', eraserMode);
    if (window.TamanAudio) window.TamanAudio.playPop();
  }

  function downloadCombinedPng() {
    const outCanvas = document.createElement('canvas');
    outCanvas.width = canvas.width;
    outCanvas.height = canvas.height;
    const outCtx = outCanvas.getContext('2d');

    // Layer 1: Latar putih + coretan anak
    outCtx.fillStyle = '#FFFFFF';
    outCtx.fillRect(0, 0, outCanvas.width, outCanvas.height);
    outCtx.drawImage(canvas, 0, 0);

    // Layer 2: Gabungkan sketsa garis hitam dengan mode multiply
    outCtx.globalCompositeOperation = 'multiply';
    outCtx.drawImage(sketchOverlay, 0, 0, outCanvas.width, outCanvas.height);
    outCtx.globalCompositeOperation = 'source-over';

    let dataUrl;
    try {
      dataUrl = outCanvas.toDataURL('image/png');
    } catch (err) {
      // Fallback jika browser membatasi toDataURL pada protokol file://
      dataUrl = canvas.toDataURL('image/png');
    }

    const link = document.createElement('a');
    link.download = 'karya-taman-pintar.png';
    link.href = dataUrl;
    link.click();

    if (window.TamanAudio) window.TamanAudio.playSparkle();
  }

  document.addEventListener('DOMContentLoaded', () => {
    fillCanvasWhite();

    // Pointer Events (Mouse + Touch + Stylus)
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerUp);

    // Pilih Sketsa
    sketchButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        sketchButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        sketchOverlay.src = btn.dataset.sketch;
        if (window.TamanAudio) window.TamanAudio.playPop();
      });
    });

    // Alat Kuas & Penghapus
    brushBtn.addEventListener('click', () => setActiveTool(false));
    eraserBtn.addEventListener('click', () => setActiveTool(true));

    // Ukuran Kuas
    sizeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        sizeButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        currentSize = Number(btn.dataset.size) || 22;
        if (window.TamanAudio) window.TamanAudio.playPop();
      });
    });

    // Palet Warna
    colorSwatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        colorSwatches.forEach((s) => s.classList.remove('is-active'));
        swatch.classList.add('is-active');
        currentColor = swatch.dataset.color;
        if (isEraser) {
          setActiveTool(false);
        } else if (window.TamanAudio) {
          window.TamanAudio.playPop();
        }
      });
    });

    // Reset Kanvas
    resetBtn.addEventListener('click', () => {
      fillCanvasWhite();
      if (window.TamanAudio) window.TamanAudio.playPop();
    });

    // Simpan PNG
    saveBtn.addEventListener('click', downloadCombinedPng);
  });
})();
