const { calculatePanchangam } = require('./src/services/panchangam.js');
const date = new Date();
const p = calculatePanchangam(date, 13.0827, 80.2707, 'Asia/Kolkata');
console.log(JSON.stringify(p, null, 2));
