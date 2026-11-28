const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const sizeInput = document.getElementById('size');
const colorInput = document.getElementById('color');
const drawBtn = document.getElementById('draw');
const eraseBtn = document.getElementById('erase');

let tool = 'draw';
let drawing = false;
const history = [];

function fillWhite() {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function saveState() {
  history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
}

function setTool(newTool) {
  tool = newTool;
  drawBtn.classList.toggle('active', tool === 'draw');
  eraseBtn.classList.toggle('active', tool === 'erase');
}

function start(e) {
  saveState();
  drawing = true;
  ctx.lineWidth = sizeInput.value;
  ctx.lineCap = 'round';
  ctx.strokeStyle = tool === 'erase' ? '#ffffff' : colorInput.value;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
  ctx.lineTo(e.offsetX + 0.01, e.offsetY); 
  ctx.stroke();
}

function move(e) {
  if (!drawing) return;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
}

function stop() {
  drawing = false;
}

function undo() {
  if (history.length > 0) {
    ctx.putImageData(history.pop(), 0, 0);
  }
}

function clearCanvas() {
  saveState();
  fillWhite();
}

canvas.addEventListener('pointerdown', start);
canvas.addEventListener('pointermove', move);
canvas.addEventListener('pointerup', stop);
canvas.addEventListener('pointerleave', stop);

drawBtn.addEventListener('click', () => setTool('draw'));
eraseBtn.addEventListener('click', () => setTool('erase'));
document.getElementById('undo').addEventListener('click', undo);
document.getElementById('clear').addEventListener('click', clearCanvas);

const wrap = document.getElementById('canvas-wrap');
canvas.width = wrap.clientWidth;
canvas.height = wrap.clientHeight;
fillWhite();
