'use strict';

const { calcNakshatra, RASIS } = require('./panchangam');

const HOUSE_LORDS = ['செவ்வாய்', 'சுக்ரன்', 'புதன்', 'சந்திரன்', 'சூரியன்', 'புதன்', 'சுக்ரன்', 'செவ்வாய்', 'குரு', 'சனி', 'சனி', 'குரு'];
const DASA_LORDS = ['கேது', 'சுக்ரன்', 'சூரியன்', 'சந்திரன்', 'செவ்வாய்', 'ராகு', 'குரு', 'சனி', 'புதன்'];
const DASA_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];

function jd(date) { const y = date.getUTCFullYear(), m = date.getUTCMonth() + 1, d = date.getUTCDate(), h = date.getUTCHours() + date.getUTCMinutes() / 60; const a = Math.floor((14 - m) / 12), yr = y + 4800 - a, mo = m + 12 * a - 3; const n = d + Math.floor((153 * mo + 2) / 5) + 365 * yr + Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045; return n - 0.5 + h / 24; }
function sl(j) { const n = j - 2451545; const L = ((280.46 + 0.9856474 * n) % 360 + 360) % 360; const g = ((357.528 + 0.9856003 * n) % 360 + 360) % 360 * Math.PI / 180; return ((L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360 + 360) % 360; }
function ml(j) { const n = j - 2451545; const L = ((218.316 + 13.176396 * n) % 360 + 360) % 360; const M = ((134.963 + 13.064993 * n) % 360 + 360) % 360 * Math.PI / 180; const F = ((93.272 + 13.229350 * n) % 360 + 360) % 360 * Math.PI / 180; return ((L + 6.289 * Math.sin(M) - 1.274 * Math.sin(2 * F - M) + 0.658 * Math.sin(2 * F)) % 360 + 360) % 360; }

function getPlanetLons(j) {
    const n = j - 2451545;
    return {
        'சூரியன்': sl(j),
        'சந்திரன்': ml(j),
        'புதன்': ((252.251 + 4.092338 * n) % 360 + 360) % 360,
        'சுக்ரன்': ((181.979 + 1.602136 * n) % 360 + 360) % 360,
        'செவ்வாய்': ((355.433 + 0.524033 * n) % 360 + 360) % 360,
        'குரு': ((34.351 + 0.083056 * n) % 360 + 360) % 360,
        'சனி': ((50.077 + 0.033459 * n) % 360 + 360) % 360,
        'ராகு': ((125.045 - 0.052954 * n) % 360 + 360) % 360,
        'கேது': ((305.045 - 0.052954 * n) % 360 + 360) % 360,
    };
}

function ascendant(j, lat, lon) {
    const n = j - 2451545;
    const gmst = ((280.46061837 + 360.98564736629 * n) % 360 + 360) % 360;
    const lst = ((gmst + lon) % 360 + 360) % 360;
    return ((lst - 23.15) % 360 + 360) % 360;
}

function calculateYogas(planets, ascRasiIdx) {
    const yogas = [];
    const getRasi = p => planets.find(x => x.planet === p)?.rasi;
    const isKendra = (r1, r2) => {
        const i1 = RASIS.indexOf(r1), i2 = RASIS.indexOf(r2);
        return i1 !== -1 && i2 !== -1 && [0, 3, 6, 9].includes((i2 - i1 + 12) % 12);
    };

    const jupiterRasi = getRasi('குரு');
    const moonRasi = getRasi('சந்திரன்');
    if (jupiterRasi && moonRasi && isKendra(moonRasi, jupiterRasi)) {
        yogas.push({ name: 'கஜ கேசரி யோகம்', description: 'செல்வம், புகழ் மற்றும் சிறந்த குணாதிசயங்களை தரும்.' });
    }

    const marsRasi = getRasi('செவ்வாய்');
    if (marsRasi) {
        const marsHouse = (RASIS.indexOf(marsRasi) - ascRasiIdx + 12) % 12 + 1;
        if ([1, 2, 4, 7, 8, 12].includes(marsHouse)) {
            yogas.push({ name: 'செவ்வாய் தோஷம்', description: 'திருமணப் பொறுத்தத்தில் கவனம் தேவை.' });
        }
    }
    return yogas;
}

function calculateTransits(moonRasiName, date) {
    const dt = date ? new Date(date) : new Date();
    dt.setUTCHours(0, 0, 0, 0);
    const j = jd(dt);
    const lons = getPlanetLons(j);
    const getHouse = lon => (Math.floor(lon / 30) - RASIS.indexOf(moonRasiName) + 12) % 12 + 1;

    return {
        date: dt.toISOString().split('T')[0],
        moon_rasi: moonRasiName,
        transits: [
            { planet: 'சனி', house_from_moon: getHouse(lons['சனி']) },
            { planet: 'குரு', house_from_moon: getHouse(lons['குரு']) },
            { planet: 'ராகு', house_from_moon: getHouse(lons['ராகு']) },
            { planet: 'கேது', house_from_moon: getHouse(lons['கேது']) }
        ]
    };
}

function generateBirthChart(birthDate, birthTime, latitude, longitude, timezone = 'Asia/Kolkata') {
    const [hour, minute] = birthTime.split(':').map(Number);
    const dt = new Date(birthDate);
    dt.setUTCHours(hour - 5, minute - 30, 0, 0);

    const j = jd(dt);
    const lons = getPlanetLons(j);
    const ascLon = ascendant(j, latitude, longitude);
    const ascRasiIdx = Math.floor(ascLon / 30);
    const moonLon = lons['சந்திரன்'];
    const moonRasiIdx = Math.floor(moonLon / 30);
    const nakshatra = calcNakshatra(moonLon);

    const planets = Object.entries(lons).map(([name, lon]) => ({ planet: name, rasi: RASIS[Math.floor(lon / 30)], degree: parseFloat((lon % 30).toFixed(2)), retrograde: false }));

    const houses = Array.from({ length: 12 }, (_, i) => {
        const hRasi = (ascRasiIdx + i) % 12;
        return { house_number: i + 1, rasi: RASIS[hRasi], lord: HOUSE_LORDS[hRasi], planets: planets.filter(p => RASIS.indexOf(p.rasi) === hRasi).map(p => p.planet) };
    });

    const dasaIdx = nakshatra.index % 9;
    const yogas = calculateYogas(planets, ascRasiIdx);

    return {
        lagnam: { rasi_index: ascRasiIdx, rasi_name: RASIS[ascRasiIdx], degree: parseFloat((ascLon % 30).toFixed(2)) },
        rasi: { index: moonRasiIdx, name: RASIS[moonRasiIdx] },
        nakshatra, planets, houses, yogas,
        dasa_system: 'Vimshottari',
        current_dasa: { maha_dasa: DASA_LORDS[dasaIdx], years: DASA_YEARS[dasaIdx], start_date: dt.toISOString().split('T')[0] },
    };
}

module.exports = { generateBirthChart, calculateTransits };
