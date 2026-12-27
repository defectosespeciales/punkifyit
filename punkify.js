/*
 * Punkify-it
 * © DFX 2026
 */
'use strict';

// Carpeta con las letras originales (1280 x 1920). No se incluyen en el repositorio.
const LETTERS_URL = 'https://defectosespeciales.com/portfolio/exp/punkifyit/punk_letters/';

const MARGIN = 30;
const SPACE_WIDTH = 60;
const VERSIONS = 2;

// La app original usaba las letras reducidas a 200 x 300 y recortadas.
// Este recorte reproduce aquellas: [ancho, alto, x, y] dentro del lienzo de 200 x 300.
const SCALED_WIDTH = 200;
const SCALED_HEIGHT = 300;
const CROPS = {
  '0-01': [149, 217, 20.5, 41.75],
  '0-02': [138, 299, 31.125, 0.5],
  '1-01': [111, 292, 42.875, 4.125],
  '1-02': [112, 294, 44.125, 3.125],
  '2-01': [159, 281, 20.75, 10.625],
  '2-02': [179, 298, 10.5, 1],
  '3-01': [171, 258, 14.5, 20.875],
  '3-02': [196, 287, 2, 6.5],
  '4-01': [157, 210, 20, 47.375],
  '4-02': [199, 238, 0.375, 31],
  '5-01': [171, 256, 14.375, 21.875],
  '5-02': [200, 192, 0.125, 53.75],
  '6-01': [110, 274, 45.125, 13.5],
  '6-02': [200, 221, 0.125, 39.5],
  '7-01': [111, 284, 47.75, 9.75],
  '7-02': [198, 287, 1.75, 6.5],
  '8-01': [200, 184, 0, 58.125],
  '8-02': [169, 209, 15.25, 41.75],
  '9-01': [122, 233, 39.25, 33.875],
  '9-02': [188, 298, 6.125, 1.125],
  'A-01': [128, 153, 37.25, 78],
  'A-02': [152, 299, 24.625, 0.25],
  'B-01': [168, 116, 16.125, 92.375],
  'B-02': [199, 230, 0.5, 35],
  'C-01': [173, 245, 13.625, 27.875],
  'C-02': [198, 207, -0.125, 48],
  'D-01': [147, 231, 26.125, 36.125],
  'D-02': [121, 298, 39.375, 0.5],
  'E-01': [164, 229, 18.5, 32.75],
  'E-02': [159, 296, 20.375, 2.125],
  'F-01': [121, 240, 35.625, 24.25],
  'F-02': [151, 300, 24.5, 0.375],
  'G-01': [117, 295, 37, 1.75],
  'G-02': [182, 293, 9.875, 3.625],
  'H-01': [96, 288, 52.125, 5.125],
  'H-02': [200, 241, 0, 29.5],
  'I-01': [87, 222, 56.625, 39.375],
  'I-02': [87, 296, 56.125, 2],
  'J-01': [200, 264, 0.25, 18],
  'J-02': [171, 250, 14.5, 25],
  'K-01': [200, 255, 0.625, 23],
  'K-02': [161, 126, 19.625, 87.375],
  'L-01': [141, 299, 29.5, 0.5],
  'L-02': [170, 290, 15, 5],
  'M-01': [197, 300, 1.625, -0.5],
  'M-02': [171, 205, 14.375, 47.5],
  'N-01': [199, 256, 0.625, 22],
  'N-02': [160, 234, 16.75, 35.375],
  'O-01': [196, 191, 2, 54.5],
  'O-02': [170, 278, 15.25, 11],
  'P-01': [156, 300, 22, -0.375],
  'P-02': [161, 234, 19.625, 33.375],
  'Q-01': [150, 173, 21.75, 63.875],
  'Q-02': [168, 300, 16.125, 0.375],
  'R-01': [148, 219, 26, 40.875],
  'R-02': [200, 201, -0.5, 49.5],
  'S-01': [124, 295, 38, 3.5],
  'S-02': [123, 294, 38.25, 3.75],
  'T-01': [135, 237, 35.5, 36.25],
  'T-02': [200, 228, 0, 36],
  'U-01': [120, 202, 40.125, 49.25],
  'U-02': [155, 299, 22.5, 0.5],
  'V-01': [152, 211, 23.75, 52],
  'V-02': [159, 300, 20.5, -0.25],
  'W-01': [167, 168, 16.625, 66],
  'W-02': [200, 300, 0, 0],
  'X-01': [128, 293, 39.125, 4.75],
  'X-02': [140, 299, 29.625, 0.5],
  'Y-01': [128, 160, 36, 70.375],
  'Y-02': [162, 300, 17, 0.125],
  'Z-01': [161, 260, 19.5, 20.25],
  'Z-02': [147, 300, 26.625, 0.125],
};

// En la carpeta remota, W-02 es una M: la app original la usaba girada 180 grados.
const UPSIDE_DOWN = new Set(['W-02']);

const letterCache = new Map();

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous'; // Sin esto no se podría exportar el PNG desde otro dominio
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo cargar ' + url));
    img.src = url;
  });
}

async function prepareLetter(key) {
  const url = LETTERS_URL + key + '.png';
  // Si falla, puede ser por una respuesta antigua guardada en la caché: se pide una vez más sin ella
  const img = await loadImage(url).catch(() => loadImage(url + '?t=' + Date.now()));
  const [width, height, x, y] = CROPS[key];
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.translate(-x, -y);
  if (UPSIDE_DOWN.has(key)) {
    ctx.translate(SCALED_WIDTH, SCALED_HEIGHT);
    ctx.rotate(Math.PI);
  }
  ctx.drawImage(img, 0, 0, SCALED_WIDTH, SCALED_HEIGHT);
  return canvas;
}

// Cada letra se descarga una sola vez por visita; si falla, se podrá reintentar.
function getLetter(key) {
  if (!letterCache.has(key)) {
    const letter = prepareLetter(key);
    letter.catch(() => letterCache.delete(key));
    letterCache.set(key, letter);
  }
  return letterCache.get(key);
}

async function composeTitle(text) {
  const keys = [...text].map(char =>
    /[A-Z0-9]/.test(char) ? `${char}-0${rand(1, VERSIONS)}` : null);
  const letters = await Promise.all(keys.map(key => key && getLetter(key)));

  const pieces = [];
  let width = MARGIN;
  let maxHeight = 0;
  letters.forEach((letter, i) => {
    if (!letter) {
      if (text[i] === ' ') width += SPACE_WIDTH;
      return;
    }
    const offset = rand(-15, -6);
    pieces.push({
      letter,
      x: width + offset,
      zIndex: rand(1, 100),
      rotation: rand(-5, 5),
      verticalOffset: rand(-7, 7),
    });
    width += letter.width + offset;
    maxHeight = Math.max(maxHeight, letter.height);
  });
  width += MARGIN;
  const height = maxHeight + MARGIN * 2;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  pieces.sort((a, b) => a.zIndex - b.zIndex);
  for (const { letter, x, rotation, verticalOffset } of pieces) {
    const angle = -rotation * Math.PI / 180; // PHP gira en sentido antihorario
    const sin = Math.abs(Math.sin(angle));
    const cos = Math.cos(angle);
    const rotatedWidth = Math.round(letter.width * cos + letter.height * sin);
    const rotatedHeight = Math.round(letter.width * sin + letter.height * cos);
    // Como en PHP, la esquina de cada letra cae en un píxel entero
    const left = Math.trunc(x + letter.width / 2 - rotatedWidth / 2);
    const top = Math.trunc(height / 2 + verticalOffset - rotatedHeight / 2);
    ctx.save();
    ctx.translate(left + rotatedWidth / 2, top + rotatedHeight / 2);
    ctx.rotate(angle);
    ctx.drawImage(letter, -letter.width / 2, -letter.height / 2);
    ctx.restore();
  }
  return canvas;
}

function toPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('No se pudo crear el PNG')), 'image/png');
  });
}

const input = document.getElementById('text');
const button = document.getElementById('generate');
const result = document.getElementById('result');
let currentUrl = null;

async function generate() {
  const text = input.value.toUpperCase();
  if (!text) return;

  button.disabled = true;
  button.textContent = 'Generando…';
  try {
    const blob = await toPngBlob(await composeTitle(text));
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl = URL.createObjectURL(blob);

    const img = document.createElement('img');
    img.src = currentUrl;
    img.alt = text;
    const link = document.createElement('a');
    link.href = currentUrl;
    link.download = `${text}_${Date.now().toString(16)}.png`;
    link.textContent = 'Descargar imagen';
    result.replaceChildren(img, document.createElement('br'), link);
  } catch (error) {
    console.error(error);
    result.textContent = 'No se ha podido generar la imagen. Inténtalo de nuevo.';
  } finally {
    button.disabled = false;
    button.textContent = 'Generar';
  }
}

button.addEventListener('click', generate);
input.addEventListener('input', () => {
  input.value = input.value.replace(/[^A-Za-z0-9\s]/g, '');
});
