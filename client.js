const socket = io();

let currentMultiplier = 1;
let hasCashedOut = false;

const multiplierDiv = document.getElementById('multiplier');
const cashoutBtn = document.getElementById('cashout');
const betInput = document.getElementById('bet');
const statusDiv = document.getElementById('status');

cashoutBtn.addEventListener('click', () => {
    if (!hasCashedOut) {
        socket.emit('cashout', { bet: Number(betInput.value) });
        hasCashedOut = true;
        statusDiv.innerText = 'You cashed out!';
    }
});

socket.on('multiplier', (mult) => {
    currentMultiplier = mult;
    multiplierDiv.innerText = `Multiplier: ${currentMultiplier}x`;
});

socket.on('crash', () => {
    multiplierDiv.innerText += ' 💥 CRASHED!';
    hasCashedOut = false;
    statusDiv.innerText = '';
});
