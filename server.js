const express = require('express');
const app = express();
const http = require('http').Server(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let multiplier = 1;
let crashPoint = 0;

function startRound() {
    multiplier = 1;
    crashPoint = Math.max(1, Math.random() * 20); // random crash 1x - 20x
    let interval = setInterval(() => {
        multiplier += 0.1; 
        io.emit('multiplier', multiplier.toFixed(2));
        if (multiplier >= crashPoint) {
            io.emit('crash');
            clearInterval(interval);
            setTimeout(startRound, 5000); // next round in 5 sec
        }
    }, 100); // update every 100ms
}

io.on('connection', (socket) => {
    console.log('User connected');

    socket.on('cashout', (data) => {
        let profit = data.bet * multiplier;
        socket.emit('status', `Cashed out: ${profit.toFixed(2)} coins`);
    });
});

http.listen(3000, '0.0.0.0', () => {
    console.log('Server running on http://0.0.0.0:3000');
    startRound();
});
