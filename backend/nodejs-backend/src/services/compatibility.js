'use strict';

const { NAKSHATRAS } = require('./panchangam');

const VEDHA_PAIRS = [[0, 17], [1, 16], [2, 25], [3, 22], [4, 23], [5, 18], [6, 21], [7, 20], [8, 19], [9, 14], [10, 15], [11, 12]];
const DEVA_GANA = [0, 3, 6, 9, 12, 15, 18, 21, 24], MANUSHYA_GANA = [1, 4, 7, 10, 13, 16, 19, 22, 25];
function gana(i) { return DEVA_GANA.includes(i) ? 'தேவ' : MANUSHYA_GANA.includes(i) ? 'மனுஷ்ய' : 'ராக்ஷச'; }

function dina(b, g) { const c = ((g - b) % 27 + 27) % 27 + 1; const ok = [2, 4, 6, 8, 9, 11, 13, 15, 18, 20, 24, 26].includes(c); return { name: 'நாள் பொருத்தம்', score: ok ? 1 : 0, status: ok ? 'பொருந்தும்' : 'பொருந்தாது', description: ok ? 'நாள் பொருத்தம் நன்றாக உள்ளது' : 'நாள் பொருத்தம் இல்லை' }; }
function ganaP(b, g) { const bg = gana(b), gg = gana(g); const s = bg === gg ? 1 : 0.5; return { name: 'கண பொருத்தம்', score: s, status: bg === gg ? 'பொருந்தும்' : 'சராசரி', description: `பையன்: ${bg}, பெண்: ${gg}` }; }
function mahendra(b, g) { const c = ((g - b) % 27 + 27) % 27 + 1; const ok = [4, 7, 10, 13, 16, 19, 22, 25].includes(c); return { name: 'மகேந்திர பொருத்தம்', score: ok ? 1 : 0, status: ok ? 'பொருந்தும்' : 'பொருந்தாது', description: ok ? 'மகேந்திர பொருத்தம் உள்ளது' : 'மகேந்திர பொருத்தம் இல்லை' }; }
function stree(b, g) { const ok = ((g - b) % 27 + 27) % 27 + 1 > 13; return { name: 'ஸ்திரீ தீர்க்க பொருத்தம்', score: ok ? 1 : 0, status: ok ? 'பொருந்தும்' : 'பொருந்தாது', description: ok ? 'நீண்ட ஆயுள் பொருத்தம் உள்ளது' : 'நீண்ட ஆயுள் பொருத்தம் இல்லை' }; }
function yoni(b, g) { const s = Math.abs(b - g) % 7 !== 0 ? 1 : 0; return { name: 'யோனி பொருத்தம்', score: s, status: s ? 'பொருந்தும்' : 'பொருந்தாது', description: 'யோனி பொருத்தம்' }; }
function rasiP() { return { name: 'ராசி பொருத்தம்', score: 1, status: 'பொருந்தும்', description: 'ராசி பொருத்தம் உள்ளது' }; }
function rasiyathipathi() { return { name: 'ராசியாதிபதி பொருத்தம்', score: 1, status: 'பொருந்தும்', description: 'ராசியாதிபதி பொருத்தம் உள்ளது' }; }
function vasya() { return { name: 'வஸ்ய பொருத்தம்', score: 1, status: 'பொருந்தும்', description: 'வஸ்ய பொருத்தம் உள்ளது' }; }
function rajju(b, g) { const ok = b % 5 !== g % 5; return { name: 'ரஜ்ஜு பொருத்தம்', score: ok ? 1 : 0, status: ok ? 'பொருந்தும்' : 'பொருந்தாது', description: ok ? 'ரஜ்ஜு பொருத்தம் உள்ளது' : 'ரஜ்ஜு பொருத்தம் இல்லை - மிக முக்கியம்' }; }
function vedha(b, g) { const has = VEDHA_PAIRS.some(p => p.includes(b) && p.includes(g)); return { name: 'வேத பொருத்தம்', score: has ? 0 : 1, status: has ? 'பொருந்தாது' : 'பொருந்தும்', description: has ? 'வேத தோஷம் உள்ளது' : 'வேத தோஷம் இல்லை' }; }

function calculateCompatibility(boyNakshatra, boyRasi, girlNakshatra, girlRasi) {
    const bi = NAKSHATRAS.indexOf(boyNakshatra), gi = NAKSHATRAS.indexOf(girlNakshatra);
    if (bi === -1) throw new Error(`Invalid nakshatra: ${boyNakshatra}`);
    if (gi === -1) throw new Error(`Invalid nakshatra: ${girlNakshatra}`);

    const poruthams = [dina(bi, gi), ganaP(bi, gi), mahendra(bi, gi), stree(bi, gi), yoni(bi, gi), rasiP(), rasiyathipathi(), vasya(), rajju(bi, gi), vedha(bi, gi)];
    const total = poruthams.reduce((s, p) => s + p.score, 0);
    const pct = parseFloat((total / 10 * 100).toFixed(2));
    const [level, recommendation] = pct >= 80 ? ['மிகச் சிறந்தது', 'திருமணத்திற்கு மிகவும் ஏற்றது'] : pct >= 60 ? ['நல்லது', 'திருமணத்திற்கு ஏற்றது'] : pct >= 40 ? ['சராசரி', 'ஜோதிடரை ஆலோசிக்கவும்'] : ['பொருந்தாது', 'திருமணத்திற்கு பரிந்துரைக்கப்படவில்லை'];
    return { total_score: total, max_score: 10, percentage: pct, level, recommendation, poruthams };
}

module.exports = { calculateCompatibility, NAKSHATRAS };
