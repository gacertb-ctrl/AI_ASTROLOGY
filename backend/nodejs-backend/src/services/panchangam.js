'use strict';

const SunCalc = require('suncalc');

/**
 * Tamil Panchangam Service
 * Pure-JS calculation of Tithi, Nakshatra, Yoga, Karana
 */

const TAMIL_MONTHS = ['சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி', 'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி'];
const NAKSHATRAS = ['அஸ்வினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிஷம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'];
const TITHIS = ['பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி', 'பௌர்ணமி', 'பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி', 'அமாவாசை'];
const YOGAS = ['விஷ்கம்பம்', 'பிரீதி', 'ஆயுஷ்மான்', 'சௌபாக்யம்', 'சோபனம்', 'அதிகண்டம்', 'சுகர்மா', 'த்ருதி', 'சூலம்', 'கண்டம்', 'விருத்தி', 'துருவம்', 'வியாகாதம்', 'ஹர்ஷணம்', 'வஜ்ரம்', 'சித்தி', 'வியதீபாதம்', 'வரீயான்', 'பரிகம்', 'சிவம்', 'சித்தம்', 'சாத்யம்', 'சுபம்', 'சுக்லம்', 'பிரம்மம்', 'இந்திரம்', 'வைத்ருதி'];
const KARANAS = ['பவ', 'பாலவ', 'கௌலவ', 'தைதுல', 'கர', 'வணிஜ்', 'விஷ்டி', 'சகுனி', 'சதுஷ்பாத', 'நாக', 'கிம்ஸ்துக்ன'];
const RASIS = ['மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்'];
const WEEKDAYS_TAMIL = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];
const NAKSHATRA_LORDS = ['கேது', 'சுக்ரன்', 'சூரியன்', 'சந்திரன்', 'செவ்வாய்', 'ராகு', 'குரு', 'சனி', 'புதன்'];

const RAAHU_KAALAM = [
    { start: "16:30", end: "18:00" }, // 0: Sunday
    { start: "07:30", end: "09:00" }, // 1: Monday
    { start: "15:00", end: "16:30" }, // 2: Tuesday
    { start: "12:00", end: "13:30" }, // 3: Wednesday
    { start: "13:30", end: "15:00" }, // 4: Thursday
    { start: "10:30", end: "12:00" }, // 5: Friday
    { start: "09:00", end: "10:30" }  // 6: Saturday
];

const YEMAGANDAM = [
    { start: "12:00", end: "13:30" }, // 0: Sunday
    { start: "10:30", end: "12:00" }, // 1: Monday
    { start: "09:00", end: "10:30" }, // 2: Tuesday
    { start: "07:30", end: "09:00" }, // 3: Wednesday
    { start: "06:00", end: "07:30" }, // 4: Thursday
    { start: "15:00", end: "16:30" }, // 5: Friday
    { start: "13:30", end: "15:00" }  // 6: Saturday
];

const KULIGAI = [
    { start: "15:00", end: "16:30" }, // 0: Sunday
    { start: "13:30", end: "15:00" }, // 1: Monday
    { start: "12:00", end: "13:30" }, // 2: Tuesday
    { start: "10:30", end: "12:00" }, // 3: Wednesday
    { start: "09:00", end: "10:30" }, // 4: Thursday
    { start: "07:30", end: "09:00" }, // 5: Friday
    { start: "06:00", end: "07:30" }  // 6: Saturday
];

const SOOLAM = [
    "மேற்கு (West)", "கிழக்கு (East)", "வடக்கு (North)", "வடக்கு (North)", "தெற்கு (South)", "மேற்கு (West)", "கிழக்கு (East)"
];

const PARIGARAM = [
    "வெல்லம் (Jaggery)", "தயிர் (Curd)", "பால் (Milk)", "பால் (Milk)", "தைலம் (Oil)", "வெல்லம் (Jaggery)", "தயிர் (Curd)"
];

const NALLA_NERAM = [
    { am: "07:30 - 08:30", pm: "15:30 - 16:30" }, // 0: Sunday
    { am: "06:30 - 07:30", pm: "16:30 - 17:30" }, // 1: Monday
    { am: "07:30 - 08:30", pm: "16:30 - 17:30" }, // 2: Tuesday
    { am: "09:30 - 10:30", pm: "16:30 - 17:30" }, // 3: Wednesday
    { am: "10:30 - 11:30", pm: "15:30 - 16:30" }, // 4: Thursday
    { am: "09:30 - 10:30", pm: "16:30 - 17:30" }, // 5: Friday
    { am: "07:30 - 08:30", pm: "16:30 - 17:30" }  // 6: Saturday
];

const GOWRI_NALLA_NERAM = [
    { am: "10:30 - 11:30", pm: "13:30 - 14:30" }, // 0: Sunday (Approximate mapping for Gowri Nalla Neram)
    { am: "09:30 - 10:30", pm: "19:30 - 20:30" }, // 1: Monday
    { am: "10:30 - 11:30", pm: "19:30 - 20:30" }, // 2: Tuesday
    { am: "13:30 - 14:30", pm: "19:30 - 20:30" }, // 3: Wednesday
    { am: "12:30 - 13:30", pm: "18:30 - 19:30" }, // 4: Thursday
    { am: "12:30 - 13:30", pm: "19:30 - 20:30" }, // 5: Friday
    { am: "10:30 - 11:30", pm: "19:30 - 20:30" }  // 6: Saturday
];

const NAALS = ["அமிர்த யோகம்", "சித்த யோகம்", "மரண யோகம்", "பிரபாஞ்சன யோகம்"];

function dateToJulian(date) {
    const y = date.getUTCFullYear(), m = date.getUTCMonth() + 1, d = date.getUTCDate();
    const h = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const a = Math.floor((14 - m) / 12), yr = y + 4800 - a, mo = m + 12 * a - 3;
    const jdn = d + Math.floor((153 * mo + 2) / 5) + 365 * yr + Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045;
    return jdn - 0.5 + h / 24;
}
function sunLon(jd) { const n = jd - 2451545; const L = ((280.46 + 0.9856474 * n) % 360 + 360) % 360; const g = ((357.528 + 0.9856003 * n) % 360 + 360) % 360 * Math.PI / 180; return ((L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360 + 360) % 360; }
function moonLon(jd) { const n = jd - 2451545; const L = ((218.316 + 13.176396 * n) % 360 + 360) % 360; const M = ((134.963 + 13.064993 * n) % 360 + 360) % 360 * Math.PI / 180; const F = ((93.272 + 13.229350 * n) % 360 + 360) % 360 * Math.PI / 180; return ((L + 6.289 * Math.sin(M) - 1.274 * Math.sin(2 * F - M) + 0.658 * Math.sin(2 * F)) % 360 + 360) % 360; }

function calcNakshatra(ml) { const idx = Math.floor(ml / (360 / 27)); return { index: idx, name: NAKSHATRAS[idx], pada: Math.floor((ml % (360 / 27)) / (360 / 108)) + 1, lord: NAKSHATRA_LORDS[idx % 9] }; }
function calcTithi(sl, ml) { const e = ((ml - sl) % 360 + 360) % 360; const idx = Math.floor(e / 12); return { index: idx, name: TITHIS[idx], paksha: idx < 15 ? 'சுக்ல பக்ஷம்' : 'கிருஷ்ண பக்ஷம்', percentage: parseFloat(((e % 12) / 12 * 100).toFixed(2)) }; }
function calcYoga(sl, ml) { const v = ((sl + ml) % 360 + 360) % 360; const idx = Math.floor(v / (360 / 27)); return { index: idx, name: YOGAS[idx] }; }
function calcKarana(sl, ml) { const e = ((ml - sl) % 360 + 360) % 360; return { index: Math.floor(e / 6) % 11, name: KARANAS[Math.floor(e / 6) % 11] }; }
function isAuspicious(nak, tithi) { return ![3, 8, 13].includes(tithi.index) && ![8, 17, 25].includes(nak.index); }
function specialNotes(tithi) { const n = []; if ([10, 25].includes(tithi.index)) n.push('ஏகாதசி விரதம்'); if (tithi.index === 14) n.push('பௌர்ணமி'); if (tithi.index === 29) n.push('அமாவாசை'); return n; }

// Determines Chandirashtamam - Rasi experiencing Chandirashtamam is 8th from the moon sign
function calcChandirashtamam(moonRasiIdx) {
    // If today moon is in Mesha (0), the Rasi experiencing Chandirashtamam is Kanni (5)
    // because Mesha is the 8th house from Kanni. So Janma Rasi index = (moonRasiIdx + 5) % 12
    console.log(moonRasiIdx);
    const chandraIdx = (moonRasiIdx + 7) % 12;
    return RASIS[chandraIdx];
}

// Determines Lagnam - Very roughly based on sun + time elapsed since sunrise
function calcLagnam(sunRasiIdx, date) {
    const hoursSinceSunrise = date.getHours() + date.getMinutes() / 60 - 6.0; // Assume 6 AM sunrise
    const rasiShift = Math.floor(hoursSinceSunrise / 2); // roughly 2 hours per rasi
    let lagnamIdx = sunRasiIdx + rasiShift;
    if (lagnamIdx < 0) {
        lagnamIdx = 12 + (lagnamIdx % 12);
    }
    return RASIS[lagnamIdx % 12];
}

function calculatePanchangam(date, latitude = 13.0827, longitude = 80.2707, timezone = 'Asia/Kolkata') {
    const jd = dateToJulian(date);
    const sl = sunLon(jd), ml = moonLon(jd);
    const nakshatra = calcNakshatra(ml), tithi = calcTithi(sl, ml), yoga = calcYoga(sl, ml), karana = calcKarana(sl, ml);
    const sunRasiIdx = Math.floor(sl / 30), moonRasiIdx = Math.floor(ml / 28);
    const dayOfWeek = date.getDay();

    // Derived values block
    const chandirashtamam = calcChandirashtamam(moonRasiIdx);
    const lagnam = calcLagnam(sunRasiIdx, date);
    const naal = NAALS[(tithi.index + dayOfWeek) % 4];

    // Standard format for Sraardha Thithi
    const sraardhaThithi = tithi.name;

    // Sunrise and Sunset using SunCalc
    const times = SunCalc.getTimes(date, latitude, longitude);
    const formatTime = (d) => {
        if (!d || isNaN(d)) return "06:00";
        return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: timezone });
    };

    return {
        date: date.toISOString().split('T')[0],
        tamil_date: { month: TAMIL_MONTHS[sunRasiIdx], year: date.getFullYear() + 1000, day: date.getDate() },
        weekday: { english: date.toLocaleDateString('en-US', { weekday: 'long' }), tamil: WEEKDAYS_TAMIL[dayOfWeek] },
        nakshatra, tithi, yoga, karana,
        sunrise: formatTime(times.sunrise),
        sunset: formatTime(times.sunset),
        moon_rasi: { index: moonRasiIdx, name: RASIS[moonRasiIdx] },
        sun_rasi: { index: sunRasiIdx, name: RASIS[sunRasiIdx] },
        auspicious: isAuspicious(nakshatra, tithi),
        special_notes: specialNotes(tithi),

        // Added Data
        raahu_kaalam: RAAHU_KAALAM[dayOfWeek].start + " - " + RAAHU_KAALAM[dayOfWeek].end,
        yemagandam: YEMAGANDAM[dayOfWeek].start + " - " + YEMAGANDAM[dayOfWeek].end,
        kuligai: KULIGAI[dayOfWeek].start + " - " + KULIGAI[dayOfWeek].end,
        nalla_neram_am: NALLA_NERAM[dayOfWeek].am,
        nalla_neram_pm: NALLA_NERAM[dayOfWeek].pm,
        gowri_nalla_neram_am: GOWRI_NALLA_NERAM[dayOfWeek].am,
        gowri_nalla_neram_pm: GOWRI_NALLA_NERAM[dayOfWeek].pm,
        soolam: SOOLAM[dayOfWeek],
        parigaram: PARIGARAM[dayOfWeek],
        chandirashtamam: chandirashtamam,
        lagnam: lagnam,
        sraardha_thithi: sraardhaThithi,
        naal: naal,
        subakariyam: isAuspicious(nakshatra, tithi) ? "நன்று (Good)" : "தவிர்க்கவும் (Avoid)"
    };
}

module.exports = { calculatePanchangam, calcNakshatra, NAKSHATRAS, RASIS };
