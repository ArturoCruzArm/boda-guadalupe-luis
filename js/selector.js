// ========================================
// SUPABASE CONFIG - Boda Guadalupe & Luis
// ========================================
const SUPABASE_URL     = 'https://nzpujmlienzfetqcgsxz.supabase.co';
const SUPABASE_ANON    = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56cHVqbWxpZW56ZmV0cWNnc3h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2ODYzMzYsImV4cCI6MjA5MDI2MjMzNn0.xl3lsb-KYj5tVLKTnzpbsdEGoV9ySnswH4eyRuyEH1s';
const EVENTO_SLUG      = 'boda-guadalupe-luis';
const SB_HEADERS       = { 'apikey': SUPABASE_ANON, 'Authorization': `Bearer ${SUPABASE_ANON}`, 'Content-Type': 'application/json' };

function getSessionId() {
    const KEY = 'foro7_sid';
    let sid = localStorage.getItem(KEY);
    if (!sid) { sid = crypto.randomUUID(); localStorage.setItem(KEY, sid); }
    return sid;
}
const SESSION_ID = getSessionId();
let eventoIdCache = null;
let sbDisponible  = true;

async function sbGetEventoId() {
    if (eventoIdCache) return eventoIdCache;
    const r = await fetch(`${SUPABASE_URL}/rest/v1/eventos?slug=eq.${EVENTO_SLUG}&select=id&limit=1`, { headers: SB_HEADERS });
    const [ev] = await r.json();
    eventoIdCache = ev?.id || null;
    return eventoIdCache;
}

async function sbRegistrarVisita(pagina = 'selector') {
    try {
        const evento_id = await sbGetEventoId();
        if (!evento_id) return;
        await fetch(`${SUPABASE_URL}/rest/v1/visitas`, {
            method: 'POST',
            headers: { ...SB_HEADERS, 'Prefer': 'return=minimal' },
            body: JSON.stringify({ evento_id, pagina, session_id: SESSION_ID })
        });
    } catch(e) {}
}

// ========================================
// GLOBAL VARIABLES - Boda Guadalupe & Luis
// ========================================
// Boda del 21 de noviembre de 2026. Índice = número de toma (DSC_xxxx).
// El índice histórico identifica la misma foto en localStorage y Supabase.
// Se conserva aunque se retire una toma o se sustituya por su versión editada.
const photoCatalog = [
  {
    "index": 1,
    "file": "img/DSC_0001.webp?v=20261129-1"
  },
  {
    "index": 2,
    "file": "img/DSC_0002.webp?v=20261129-1"
  },
  {
    "index": 3,
    "file": "img/DSC_0003.webp?v=20261129-1"
  },
  {
    "index": 4,
    "file": "img/DSC_0004.webp?v=20261129-1"
  },
  {
    "index": 5,
    "file": "img/DSC_0005.webp?v=20261129-1"
  },
  {
    "index": 6,
    "file": "img/DSC_0006.webp?v=20261129-1"
  },
  {
    "index": 7,
    "file": "img/DSC_0007.webp?v=20261129-1"
  },
  {
    "index": 8,
    "file": "img/DSC_0008.webp?v=20261129-1"
  },
  {
    "index": 9,
    "file": "img/DSC_0009.webp?v=20261129-1"
  },
  {
    "index": 10,
    "file": "img/DSC_0010.webp?v=20261129-1"
  },
  {
    "index": 11,
    "file": "img/DSC_0011.webp?v=20261129-1"
  },
  {
    "index": 12,
    "file": "img/DSC_0012.webp?v=20261129-1"
  },
  {
    "index": 13,
    "file": "img/DSC_0013.webp?v=20261129-1"
  },
  {
    "index": 14,
    "file": "img/DSC_0014.webp?v=20261129-1"
  },
  {
    "index": 15,
    "file": "img/DSC_0015.webp?v=20261129-1"
  },
  {
    "index": 16,
    "file": "img/DSC_0016.webp?v=20261129-1"
  },
  {
    "index": 17,
    "file": "img/DSC_0017.webp?v=20261129-1"
  },
  {
    "index": 18,
    "file": "img/DSC_0018.webp?v=20261129-1"
  },
  {
    "index": 19,
    "file": "img/DSC_0019.webp?v=20261129-1"
  },
  {
    "index": 20,
    "file": "img/DSC_0020.webp?v=20261129-1"
  },
  {
    "index": 21,
    "file": "img/DSC_0021.webp?v=20261129-1"
  },
  {
    "index": 22,
    "file": "img/DSC_0022.webp?v=20261129-1"
  },
  {
    "index": 23,
    "file": "img/DSC_0023.webp?v=20261129-1"
  },
  {
    "index": 24,
    "file": "img/DSC_0024.webp?v=20261129-1"
  },
  {
    "index": 25,
    "file": "img/DSC_0025.webp?v=20261129-1"
  },
  {
    "index": 26,
    "file": "img/DSC_0026.webp?v=20261129-1"
  },
  {
    "index": 27,
    "file": "img/DSC_0027.webp?v=20261129-1"
  },
  {
    "index": 28,
    "file": "img/DSC_0028.webp?v=20261129-1"
  },
  {
    "index": 29,
    "file": "img/DSC_0029.webp?v=20261129-1"
  },
  {
    "index": 30,
    "file": "img/DSC_0030.webp?v=20261129-1"
  },
  {
    "index": 31,
    "file": "img/DSC_0031.webp?v=20261129-1"
  },
  {
    "index": 32,
    "file": "img/DSC_0032.webp?v=20261129-1"
  },
  {
    "index": 33,
    "file": "img/DSC_0033.webp?v=20261129-1"
  },
  {
    "index": 34,
    "file": "img/DSC_0034.webp?v=20261129-1"
  },
  {
    "index": 35,
    "file": "img/DSC_0035.webp?v=20261129-1"
  },
  {
    "index": 36,
    "file": "img/DSC_0036.webp?v=20261129-1"
  },
  {
    "index": 37,
    "file": "img/DSC_0037.webp?v=20261129-1"
  },
  {
    "index": 38,
    "file": "img/DSC_0038.webp?v=20261129-1"
  },
  {
    "index": 39,
    "file": "img/DSC_0039.webp?v=20261129-1"
  },
  {
    "index": 40,
    "file": "img/DSC_0040.webp?v=20261129-1"
  },
  {
    "index": 41,
    "file": "img/DSC_0041.webp?v=20261129-1"
  },
  {
    "index": 42,
    "file": "img/DSC_0042.webp?v=20261129-1"
  },
  {
    "index": 43,
    "file": "img/DSC_0043.webp?v=20261129-1"
  },
  {
    "index": 44,
    "file": "img/DSC_0044.webp?v=20261129-1"
  },
  {
    "index": 45,
    "file": "img/DSC_0045.webp?v=20261129-1"
  },
  {
    "index": 46,
    "file": "img/DSC_0046.webp?v=20261129-1"
  },
  {
    "index": 47,
    "file": "img/DSC_0047.webp?v=20261129-1"
  },
  {
    "index": 48,
    "file": "img/DSC_0048.webp?v=20261129-1"
  },
  {
    "index": 49,
    "file": "img/DSC_0049.webp?v=20261129-1"
  },
  {
    "index": 50,
    "file": "img/DSC_0050.webp?v=20261129-1"
  },
  {
    "index": 51,
    "file": "img/DSC_0051.webp?v=20261129-1"
  },
  {
    "index": 52,
    "file": "img/DSC_0052.webp?v=20261129-1"
  },
  {
    "index": 53,
    "file": "img/DSC_0053.webp?v=20261129-1"
  },
  {
    "index": 54,
    "file": "img/DSC_0054.webp?v=20261129-1"
  },
  {
    "index": 55,
    "file": "img/DSC_0055.webp?v=20261129-1"
  },
  {
    "index": 56,
    "file": "img/DSC_0056.webp?v=20261129-1"
  },
  {
    "index": 57,
    "file": "img/DSC_0057.webp?v=20261129-1"
  },
  {
    "index": 58,
    "file": "img/DSC_0058.webp?v=20261129-1"
  },
  {
    "index": 59,
    "file": "img/DSC_0059.webp?v=20261129-1"
  },
  {
    "index": 60,
    "file": "img/DSC_0060.webp?v=20261129-1"
  },
  {
    "index": 61,
    "file": "img/DSC_0061.webp?v=20261129-1"
  },
  {
    "index": 210,
    "file": "img/DSC_0210.webp?v=20261129-1"
  },
  {
    "index": 216,
    "file": "img/DSC_0216.webp?v=20261129-1"
  },
  {
    "index": 241,
    "file": "img/DSC_0241.webp?v=20261129-1"
  },
  {
    "index": 243,
    "file": "img/DSC_0243.webp?v=20261129-1"
  },
  {
    "index": 251,
    "file": "img/DSC_0251.webp?v=20261129-1"
  },
  {
    "index": 253,
    "file": "img/DSC_0253.webp?v=20261129-1"
  },
  {
    "index": 254,
    "file": "img/DSC_0254.webp?v=20261129-1"
  },
  {
    "index": 255,
    "file": "img/DSC_0255.webp?v=20261129-1"
  },
  {
    "index": 256,
    "file": "img/DSC_0256.webp?v=20261129-1"
  },
  {
    "index": 257,
    "file": "img/DSC_0257.webp?v=20261129-1"
  },
  {
    "index": 258,
    "file": "img/DSC_0258.webp?v=20261129-1"
  },
  {
    "index": 261,
    "file": "img/DSC_0261.webp?v=20261129-1"
  },
  {
    "index": 262,
    "file": "img/DSC_0262.webp?v=20261129-1"
  },
  {
    "index": 263,
    "file": "img/DSC_0263.webp?v=20261129-1"
  },
  {
    "index": 272,
    "file": "img/DSC_0272.webp?v=20261129-1"
  },
  {
    "index": 279,
    "file": "img/DSC_0279.webp?v=20261129-1"
  },
  {
    "index": 288,
    "file": "img/DSC_0288.webp?v=20261129-1"
  },
  {
    "index": 297,
    "file": "img/DSC_0297.webp?v=20261129-1"
  },
  {
    "index": 300,
    "file": "img/DSC_0300.webp?v=20261129-1"
  },
  {
    "index": 364,
    "file": "img/DSC_0364.webp?v=20261129-1"
  },
  {
    "index": 366,
    "file": "img/DSC_0366.webp?v=20261129-1"
  },
  {
    "index": 369,
    "file": "img/DSC_0369.webp?v=20261129-1"
  },
  {
    "index": 374,
    "file": "img/DSC_0374.webp?v=20261129-1"
  },
  {
    "index": 377,
    "file": "img/DSC_0377.webp?v=20261129-1"
  },
  {
    "index": 423,
    "file": "img/DSC_0423.webp?v=20261129-1"
  },
  {
    "index": 453,
    "file": "img/DSC_0453.webp?v=20261129-1"
  },
  {
    "index": 515,
    "file": "img/DSC_0515.webp?v=20261129-1"
  },
  {
    "index": 518,
    "file": "img/DSC_0518.webp?v=20261129-1"
  },
  {
    "index": 519,
    "file": "img/DSC_0519.webp?v=20261129-1"
  },
  {
    "index": 521,
    "file": "img/DSC_0521.webp?v=20261129-1"
  },
  {
    "index": 525,
    "file": "img/DSC_0525.webp?v=20261129-1"
  },
  {
    "index": 528,
    "file": "img/DSC_0528.webp?v=20261129-1"
  },
  {
    "index": 529,
    "file": "img/DSC_0529.webp?v=20261129-1"
  },
  {
    "index": 546,
    "file": "img/DSC_0546.webp?v=20261129-1"
  },
  {
    "index": 547,
    "file": "img/DSC_0547.webp?v=20261129-1"
  },
  {
    "index": 548,
    "file": "img/DSC_0548.webp?v=20261129-1"
  },
  {
    "index": 549,
    "file": "img/DSC_0549.webp?v=20261129-1"
  },
  {
    "index": 550,
    "file": "img/DSC_0550.webp?v=20261129-1"
  },
  {
    "index": 553,
    "file": "img/DSC_0553.webp?v=20261129-1"
  },
  {
    "index": 555,
    "file": "img/DSC_0555.webp?v=20261129-1"
  },
  {
    "index": 556,
    "file": "img/DSC_0556.webp?v=20261129-1"
  },
  {
    "index": 557,
    "file": "img/DSC_0557.webp?v=20261129-1"
  },
  {
    "index": 558,
    "file": "img/DSC_0558.webp?v=20261129-1"
  },
  {
    "index": 559,
    "file": "img/DSC_0559.webp?v=20261129-1"
  },
  {
    "index": 561,
    "file": "img/DSC_0561.webp?v=20261129-1"
  },
  {
    "index": 562,
    "file": "img/DSC_0562.webp?v=20261129-1"
  },
  {
    "index": 563,
    "file": "img/DSC_0563.webp?v=20261129-1"
  },
  {
    "index": 564,
    "file": "img/DSC_0564.webp?v=20261129-1"
  },
  {
    "index": 565,
    "file": "img/DSC_0565.webp?v=20261129-1"
  },
  {
    "index": 566,
    "file": "img/DSC_0566.webp?v=20261129-1"
  },
  {
    "index": 567,
    "file": "img/DSC_0567.webp?v=20261129-1"
  },
  {
    "index": 571,
    "file": "img/DSC_0571.webp?v=20261129-1"
  },
  {
    "index": 572,
    "file": "img/DSC_0572.webp?v=20261129-1"
  },
  {
    "index": 579,
    "file": "img/DSC_0579.webp?v=20261129-1"
  },
  {
    "index": 580,
    "file": "img/DSC_0580.webp?v=20261129-1"
  },
  {
    "index": 581,
    "file": "img/DSC_0581.webp?v=20261129-1"
  },
  {
    "index": 582,
    "file": "img/DSC_0582.webp?v=20261129-1"
  },
  {
    "index": 584,
    "file": "img/DSC_0584.webp?v=20261129-1"
  },
  {
    "index": 586,
    "file": "img/DSC_0586.webp?v=20261129-1"
  },
  {
    "index": 588,
    "file": "img/DSC_0588.webp?v=20261129-1"
  },
  {
    "index": 592,
    "file": "img/DSC_0592.webp?v=20261129-1"
  },
  {
    "index": 593,
    "file": "img/DSC_0593.webp?v=20261129-1"
  },
  {
    "index": 660,
    "file": "img/DSC_0660.webp?v=20261129-1"
  },
  {
    "index": 705,
    "file": "img/DSC_0705.webp?v=20261129-1"
  },
  {
    "index": 708,
    "file": "img/DSC_0708.webp?v=20261129-1"
  },
  {
    "index": 710,
    "file": "img/DSC_0710.webp?v=20261129-1"
  },
  {
    "index": 9309,
    "file": "img/DSC_9309.webp?v=20261129-1"
  },
  {
    "index": 9310,
    "file": "img/DSC_9310.webp?v=20261129-1"
  },
  {
    "index": 9311,
    "file": "img/DSC_9311.webp?v=20261129-1"
  },
  {
    "index": 9312,
    "file": "img/DSC_9312.webp?v=20261129-1"
  },
  {
    "index": 9313,
    "file": "img/DSC_9313.webp?v=20261129-1"
  },
  {
    "index": 9314,
    "file": "img/DSC_9314.webp?v=20261129-1"
  },
  {
    "index": 9315,
    "file": "img/DSC_9315.webp?v=20261129-1"
  },
  {
    "index": 9316,
    "file": "img/DSC_9316.webp?v=20261129-1"
  },
  {
    "index": 9317,
    "file": "img/DSC_9317.webp?v=20261129-1"
  },
  {
    "index": 9318,
    "file": "img/DSC_9318.webp?v=20261129-1"
  },
  {
    "index": 9319,
    "file": "img/DSC_9319.webp?v=20261129-1"
  },
  {
    "index": 9320,
    "file": "img/DSC_9320.webp?v=20261129-1"
  },
  {
    "index": 9321,
    "file": "img/DSC_9321.webp?v=20261129-1"
  },
  {
    "index": 9322,
    "file": "img/DSC_9322.webp?v=20261129-1"
  },
  {
    "index": 9323,
    "file": "img/DSC_9323.webp?v=20261129-1"
  },
  {
    "index": 9324,
    "file": "img/DSC_9324.webp?v=20261129-1"
  },
  {
    "index": 9325,
    "file": "img/DSC_9325.webp?v=20261129-1"
  },
  {
    "index": 9326,
    "file": "img/DSC_9326.webp?v=20261129-1"
  },
  {
    "index": 9327,
    "file": "img/DSC_9327.webp?v=20261129-1"
  },
  {
    "index": 9328,
    "file": "img/DSC_9328.webp?v=20261129-1"
  },
  {
    "index": 9329,
    "file": "img/DSC_9329.webp?v=20261129-1"
  },
  {
    "index": 9330,
    "file": "img/DSC_9330.webp?v=20261129-1"
  },
  {
    "index": 9331,
    "file": "img/DSC_9331.webp?v=20261129-1"
  },
  {
    "index": 9332,
    "file": "img/DSC_9332.webp?v=20261129-1"
  },
  {
    "index": 9333,
    "file": "img/DSC_9333.webp?v=20261129-1"
  },
  {
    "index": 9334,
    "file": "img/DSC_9334.webp?v=20261129-1"
  },
  {
    "index": 9335,
    "file": "img/DSC_9335.webp?v=20261129-1"
  },
  {
    "index": 9336,
    "file": "img/DSC_9336.webp?v=20261129-1"
  },
  {
    "index": 9337,
    "file": "img/DSC_9337.webp?v=20261129-1"
  },
  {
    "index": 9338,
    "file": "img/DSC_9338.webp?v=20261129-1"
  },
  {
    "index": 9339,
    "file": "img/DSC_9339.webp?v=20261129-1"
  },
  {
    "index": 9340,
    "file": "img/DSC_9340.webp?v=20261129-1"
  },
  {
    "index": 9341,
    "file": "img/DSC_9341.webp?v=20261129-1"
  },
  {
    "index": 9342,
    "file": "img/DSC_9342.webp?v=20261129-1"
  },
  {
    "index": 9343,
    "file": "img/DSC_9343.webp?v=20261129-1"
  },
  {
    "index": 9344,
    "file": "img/DSC_9344.webp?v=20261129-1"
  },
  {
    "index": 9345,
    "file": "img/DSC_9345.webp?v=20261129-1"
  },
  {
    "index": 9346,
    "file": "img/DSC_9346.webp?v=20261129-1"
  },
  {
    "index": 9347,
    "file": "img/DSC_9347.webp?v=20261129-1"
  },
  {
    "index": 9348,
    "file": "img/DSC_9348.webp?v=20261129-1"
  },
  {
    "index": 9349,
    "file": "img/DSC_9349.webp?v=20261129-1"
  },
  {
    "index": 9350,
    "file": "img/DSC_9350.webp?v=20261129-1"
  },
  {
    "index": 9351,
    "file": "img/DSC_9351.webp?v=20261129-1"
  },
  {
    "index": 9352,
    "file": "img/DSC_9352.webp?v=20261129-1"
  },
  {
    "index": 9353,
    "file": "img/DSC_9353.webp?v=20261129-1"
  },
  {
    "index": 9354,
    "file": "img/DSC_9354.webp?v=20261129-1"
  },
  {
    "index": 9355,
    "file": "img/DSC_9355.webp?v=20261129-1"
  },
  {
    "index": 9356,
    "file": "img/DSC_9356.webp?v=20261129-1"
  },
  {
    "index": 9357,
    "file": "img/DSC_9357.webp?v=20261129-1"
  },
  {
    "index": 9358,
    "file": "img/DSC_9358.webp?v=20261129-1"
  },
  {
    "index": 9359,
    "file": "img/DSC_9359.webp?v=20261129-1"
  },
  {
    "index": 9360,
    "file": "img/DSC_9360.webp?v=20261129-1"
  },
  {
    "index": 9361,
    "file": "img/DSC_9361.webp?v=20261129-1"
  },
  {
    "index": 9362,
    "file": "img/DSC_9362.webp?v=20261129-1"
  },
  {
    "index": 9363,
    "file": "img/DSC_9363.webp?v=20261129-1"
  },
  {
    "index": 9364,
    "file": "img/DSC_9364.webp?v=20261129-1"
  },
  {
    "index": 9365,
    "file": "img/DSC_9365.webp?v=20261129-1"
  },
  {
    "index": 9366,
    "file": "img/DSC_9366.webp?v=20261129-1"
  },
  {
    "index": 9367,
    "file": "img/DSC_9367.webp?v=20261129-1"
  },
  {
    "index": 9368,
    "file": "img/DSC_9368.webp?v=20261129-1"
  },
  {
    "index": 9369,
    "file": "img/DSC_9369.webp?v=20261129-1"
  },
  {
    "index": 9370,
    "file": "img/DSC_9370.webp?v=20261129-1"
  },
  {
    "index": 9371,
    "file": "img/DSC_9371.webp?v=20261129-1"
  },
  {
    "index": 9372,
    "file": "img/DSC_9372.webp?v=20261129-1"
  },
  {
    "index": 9373,
    "file": "img/DSC_9373.webp?v=20261129-1"
  },
  {
    "index": 9374,
    "file": "img/DSC_9374.webp?v=20261129-1"
  },
  {
    "index": 9375,
    "file": "img/DSC_9375.webp?v=20261129-1"
  },
  {
    "index": 9376,
    "file": "img/DSC_9376.webp?v=20261129-1"
  },
  {
    "index": 9377,
    "file": "img/DSC_9377.webp?v=20261129-1"
  },
  {
    "index": 9378,
    "file": "img/DSC_9378.webp?v=20261129-1"
  },
  {
    "index": 9379,
    "file": "img/DSC_9379.webp?v=20261129-1"
  },
  {
    "index": 9380,
    "file": "img/DSC_9380.webp?v=20261129-1"
  },
  {
    "index": 9381,
    "file": "img/DSC_9381.webp?v=20261129-1"
  },
  {
    "index": 9382,
    "file": "img/DSC_9382.webp?v=20261129-1"
  },
  {
    "index": 9383,
    "file": "img/DSC_9383.webp?v=20261129-1"
  },
  {
    "index": 9384,
    "file": "img/DSC_9384.webp?v=20261129-1"
  },
  {
    "index": 9385,
    "file": "img/DSC_9385.webp?v=20261129-1"
  },
  {
    "index": 9386,
    "file": "img/DSC_9386.webp?v=20261129-1"
  },
  {
    "index": 9387,
    "file": "img/DSC_9387.webp?v=20261129-1"
  },
  {
    "index": 9388,
    "file": "img/DSC_9388.webp?v=20261129-1"
  },
  {
    "index": 9389,
    "file": "img/DSC_9389.webp?v=20261129-1"
  },
  {
    "index": 9390,
    "file": "img/DSC_9390.webp?v=20261129-1"
  },
  {
    "index": 9391,
    "file": "img/DSC_9391.webp?v=20261129-1"
  },
  {
    "index": 9392,
    "file": "img/DSC_9392.webp?v=20261129-1"
  },
  {
    "index": 9393,
    "file": "img/DSC_9393.webp?v=20261129-1"
  },
  {
    "index": 9394,
    "file": "img/DSC_9394.webp?v=20261129-1"
  },
  {
    "index": 9395,
    "file": "img/DSC_9395.webp?v=20261129-1"
  },
  {
    "index": 9396,
    "file": "img/DSC_9396.webp?v=20261129-1"
  },
  {
    "index": 9397,
    "file": "img/DSC_9397.webp?v=20261129-1"
  },
  {
    "index": 9398,
    "file": "img/DSC_9398.webp?v=20261129-1"
  },
  {
    "index": 9399,
    "file": "img/DSC_9399.webp?v=20261129-1"
  },
  {
    "index": 9400,
    "file": "img/DSC_9400.webp?v=20261129-1"
  },
  {
    "index": 9401,
    "file": "img/DSC_9401.webp?v=20261129-1"
  },
  {
    "index": 9402,
    "file": "img/DSC_9402.webp?v=20261129-1"
  },
  {
    "index": 9403,
    "file": "img/DSC_9403.webp?v=20261129-1"
  },
  {
    "index": 9404,
    "file": "img/DSC_9404.webp?v=20261129-1"
  },
  {
    "index": 9405,
    "file": "img/DSC_9405.webp?v=20261129-1"
  },
  {
    "index": 9406,
    "file": "img/DSC_9406.webp?v=20261129-1"
  },
  {
    "index": 9407,
    "file": "img/DSC_9407.webp?v=20261129-1"
  },
  {
    "index": 9408,
    "file": "img/DSC_9408.webp?v=20261129-1"
  },
  {
    "index": 9409,
    "file": "img/DSC_9409.webp?v=20261129-1"
  },
  {
    "index": 9410,
    "file": "img/DSC_9410.webp?v=20261129-1"
  },
  {
    "index": 9411,
    "file": "img/DSC_9411.webp?v=20261129-1"
  },
  {
    "index": 9412,
    "file": "img/DSC_9412.webp?v=20261129-1"
  },
  {
    "index": 9413,
    "file": "img/DSC_9413.webp?v=20261129-1"
  },
  {
    "index": 9414,
    "file": "img/DSC_9414.webp?v=20261129-1"
  },
  {
    "index": 9415,
    "file": "img/DSC_9415.webp?v=20261129-1"
  },
  {
    "index": 9416,
    "file": "img/DSC_9416.webp?v=20261129-1"
  },
  {
    "index": 9417,
    "file": "img/DSC_9417.webp?v=20261129-1"
  },
  {
    "index": 9418,
    "file": "img/DSC_9418.webp?v=20261129-1"
  },
  {
    "index": 9419,
    "file": "img/DSC_9419.webp?v=20261129-1"
  },
  {
    "index": 9420,
    "file": "img/DSC_9420.webp?v=20261129-1"
  },
  {
    "index": 9421,
    "file": "img/DSC_9421.webp?v=20261129-1"
  },
  {
    "index": 9422,
    "file": "img/DSC_9422.webp?v=20261129-1"
  },
  {
    "index": 9423,
    "file": "img/DSC_9423.webp?v=20261129-1"
  },
  {
    "index": 9424,
    "file": "img/DSC_9424.webp?v=20261129-1"
  },
  {
    "index": 9425,
    "file": "img/DSC_9425.webp?v=20261129-1"
  },
  {
    "index": 9426,
    "file": "img/DSC_9426.webp?v=20261129-1"
  },
  {
    "index": 9427,
    "file": "img/DSC_9427.webp?v=20261129-1"
  },
  {
    "index": 9428,
    "file": "img/DSC_9428.webp?v=20261129-1"
  },
  {
    "index": 9429,
    "file": "img/DSC_9429.webp?v=20261129-1"
  },
  {
    "index": 9430,
    "file": "img/DSC_9430.webp?v=20261129-1"
  },
  {
    "index": 9431,
    "file": "img/DSC_9431.webp?v=20261129-1"
  },
  {
    "index": 9432,
    "file": "img/DSC_9432.webp?v=20261129-1"
  },
  {
    "index": 9433,
    "file": "img/DSC_9433.webp?v=20261129-1"
  },
  {
    "index": 9434,
    "file": "img/DSC_9434.webp?v=20261129-1"
  },
  {
    "index": 9435,
    "file": "img/DSC_9435.webp?v=20261129-1"
  },
  {
    "index": 9436,
    "file": "img/DSC_9436.webp?v=20261129-1"
  },
  {
    "index": 9437,
    "file": "img/DSC_9437.webp?v=20261129-1"
  },
  {
    "index": 9438,
    "file": "img/DSC_9438.webp?v=20261129-1"
  },
  {
    "index": 9439,
    "file": "img/DSC_9439.webp?v=20261129-1"
  },
  {
    "index": 9440,
    "file": "img/DSC_9440.webp?v=20261129-1"
  },
  {
    "index": 9441,
    "file": "img/DSC_9441.webp?v=20261129-1"
  },
  {
    "index": 9442,
    "file": "img/DSC_9442.webp?v=20261129-1"
  },
  {
    "index": 9443,
    "file": "img/DSC_9443.webp?v=20261129-1"
  },
  {
    "index": 9444,
    "file": "img/DSC_9444.webp?v=20261129-1"
  },
  {
    "index": 9445,
    "file": "img/DSC_9445.webp?v=20261129-1"
  },
  {
    "index": 9446,
    "file": "img/DSC_9446.webp?v=20261129-1"
  },
  {
    "index": 9447,
    "file": "img/DSC_9447.webp?v=20261129-1"
  },
  {
    "index": 9448,
    "file": "img/DSC_9448.webp?v=20261129-1"
  },
  {
    "index": 9449,
    "file": "img/DSC_9449.webp?v=20261129-1"
  },
  {
    "index": 9450,
    "file": "img/DSC_9450.webp?v=20261129-1"
  },
  {
    "index": 9451,
    "file": "img/DSC_9451.webp?v=20261129-1"
  },
  {
    "index": 9452,
    "file": "img/DSC_9452.webp?v=20261129-1"
  },
  {
    "index": 9453,
    "file": "img/DSC_9453.webp?v=20261129-1"
  },
  {
    "index": 9454,
    "file": "img/DSC_9454.webp?v=20261129-1"
  },
  {
    "index": 9455,
    "file": "img/DSC_9455.webp?v=20261129-1"
  },
  {
    "index": 9456,
    "file": "img/DSC_9456.webp?v=20261129-1"
  },
  {
    "index": 9457,
    "file": "img/DSC_9457.webp?v=20261129-1"
  },
  {
    "index": 9458,
    "file": "img/DSC_9458.webp?v=20261129-1"
  },
  {
    "index": 9459,
    "file": "img/DSC_9459.webp?v=20261129-1"
  },
  {
    "index": 9460,
    "file": "img/DSC_9460.webp?v=20261129-1"
  },
  {
    "index": 9461,
    "file": "img/DSC_9461.webp?v=20261129-1"
  },
  {
    "index": 9462,
    "file": "img/DSC_9462.webp?v=20261129-1"
  },
  {
    "index": 9463,
    "file": "img/DSC_9463.webp?v=20261129-1"
  },
  {
    "index": 9464,
    "file": "img/DSC_9464.webp?v=20261129-1"
  },
  {
    "index": 9465,
    "file": "img/DSC_9465.webp?v=20261129-1"
  },
  {
    "index": 9466,
    "file": "img/DSC_9466.webp?v=20261129-1"
  },
  {
    "index": 9467,
    "file": "img/DSC_9467.webp?v=20261129-1"
  },
  {
    "index": 9468,
    "file": "img/DSC_9468.webp?v=20261129-1"
  },
  {
    "index": 9469,
    "file": "img/DSC_9469.webp?v=20261129-1"
  },
  {
    "index": 9470,
    "file": "img/DSC_9470.webp?v=20261129-1"
  },
  {
    "index": 9471,
    "file": "img/DSC_9471.webp?v=20261129-1"
  },
  {
    "index": 9472,
    "file": "img/DSC_9472.webp?v=20261129-1"
  },
  {
    "index": 9473,
    "file": "img/DSC_9473.webp?v=20261129-1"
  },
  {
    "index": 9474,
    "file": "img/DSC_9474.webp?v=20261129-1"
  },
  {
    "index": 9475,
    "file": "img/DSC_9475.webp?v=20261129-1"
  },
  {
    "index": 9476,
    "file": "img/DSC_9476.webp?v=20261129-1"
  },
  {
    "index": 9477,
    "file": "img/DSC_9477.webp?v=20261129-1"
  },
  {
    "index": 9478,
    "file": "img/DSC_9478.webp?v=20261129-1"
  },
  {
    "index": 9479,
    "file": "img/DSC_9479.webp?v=20261129-1"
  },
  {
    "index": 9480,
    "file": "img/DSC_9480.webp?v=20261129-1"
  },
  {
    "index": 9481,
    "file": "img/DSC_9481.webp?v=20261129-1"
  },
  {
    "index": 9482,
    "file": "img/DSC_9482.webp?v=20261129-1"
  },
  {
    "index": 9483,
    "file": "img/DSC_9483.webp?v=20261129-1"
  }
];
const photos = [];
photoCatalog.forEach(({index, file}) => { photos[index] = file; });
const visiblePhotoIndexes = photoCatalog.map(photo => photo.index);
const photoNumber = index => visiblePhotoIndexes.indexOf(index) + 1;

// Miniatura (300 px) para la cuadrícula; la foto completa se usa en el visor y la descarga
const thumbOf = (p) => p.replace(/([^/]+)$/, 'thumb/$1');
const sinVersion = (p) => p.split('?')[0];
const fileOf = (p) => sinVersion(p).split('/').pop().replace('.webp', '').replace(/_(IA|CORREGIDA|EDITADA)$/, '');

// ── Configuración del evento (único lugar para cambiar datos del contrato) ──
const CONFIG = {
    slug:               'boda-guadalupe-luis',
    nombre:             (window.EVENT_CONFIG && window.EVENT_CONFIG.nombre)             || 'Guadalupe & Luis',
    telefono:           (window.EVENT_CONFIG && window.EVENT_CONFIG.telefono)           || '',
    fechaEvento:        (window.EVENT_CONFIG && window.EVENT_CONFIG.fechaEvento)        || new Date(2026, 10, 21, 12, 0, 0),
    limiteImpresion:    200,
    limiteInvitacion:   1,
    costoFotoAdicional: (window.EVENT_CONFIG && window.EVENT_CONFIG.costoFotoAdicional) || 15,
};

const STORAGE_KEY = 'boda_guadalupe_luis_photo_selections';
const KEY_FILTER   = 'gl_filter';
const KEY_SCROLL   = 'gl_scroll';
const KEY_LAST     = 'gl_last_photo';
const LIMITES = {
    impresion: CONFIG.limiteImpresion,
    invitacion: CONFIG.limiteInvitacion
};
const COSTO_FOTO_ADICIONAL = CONFIG.costoFotoAdicional;

let photoSelections = {};
let currentPhotoIndex = null;
let currentFilter = 'all';
let touchStartX = 0;
let touchStartY = 0;
let scrollPositionBeforeModal = 0;
let scrollSaveTimer = null;
let modalOpen = false;

// ========================================
// LOCAL STORAGE FUNCTIONS
// ========================================
function mostrarBannerSinSeleccion() {
    if (document.getElementById('banner-sin-sel')) return;
    if (visiblePhotoIndexes.some(index => { const sel = photoSelections[index]; return sel && (sel.impresion || sel.invitacion || sel.descartada); })) return;
    if (CONFIG.fechaEvento > new Date()) return;
    const banner = document.createElement('div');
    banner.id = 'banner-sin-sel';
    banner.style.cssText = 'background:#78350f;color:#fcd34d;text-align:center;padding:12px 20px;font-size:.88rem;position:sticky;top:0;z-index:200;line-height:1.5;';
    banner.innerHTML = '📸 <strong>¡Tus fotos están listas!</strong> Aún no has seleccionado ninguna foto. ¡Empieza ahora! <button onclick="this.parentElement.remove()" style="margin-left:12px;background:transparent;border:1px solid #fcd34d;color:#fcd34d;padding:1px 8px;border-radius:4px;cursor:pointer;font-size:.85rem;">×</button>';
    document.body.insertBefore(banner, document.body.firstChild);
}

async function loadSelections(isPoll = false) {
    if (!isPoll) {
        // Carga inicial: mostrar localStorage de inmediato (cero latencia)
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) photoSelections = JSON.parse(saved);
        } catch(e) { photoSelections = {}; }
    }

    if (!sbDisponible) return;
    try {
        const evento_id = await sbGetEventoId();
        if (!evento_id) { sbDisponible = false; return; }

        const r = await fetch(
            `${SUPABASE_URL}/rest/v1/selecciones?evento_id=eq.${evento_id}&select=foto_index,impresion,invitacion,descartada`,
            { headers: SB_HEADERS }
        );
        if (!r.ok) throw new Error(r.status);
        const rows = await r.json();

        const sbSelections = {};
        rows.forEach(row => {
            if (row.impresion || row.invitacion || row.descartada) {
                sbSelections[row.foto_index] = {
                    impresion: row.impresion,
                    invitacion: row.invitacion,
                    descartada: row.descartada
                };
            }
        });

        if (!isPoll) {
            // Carga inicial: merge y migrar localStorage a Supabase para que otros lo vean
            const merged = {...sbSelections};
            Object.entries(photoSelections).forEach(([idx, sel]) => {
                if (sel.impresion || sel.invitacion || sel.descartada) merged[idx] = sel;
            });
            photoSelections = merged;
            if (Object.keys(photoSelections).length > 0) {
                sbSyncSelections().catch(e => console.warn('[Supabase] Migración:', e.message));
            }
            sbRegistrarVisita('selector');
            mostrarBannerSinSeleccion();
        } else {
            // Polling: Supabase es la verdad compartida, reemplaza estado local
            photoSelections = sbSelections;
        }

        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(photoSelections)); } catch(e) {}
        renderGallery(); setupLazyLoad(); updateStats(); updateFilterButtons();
    } catch(e) {
        console.warn('[Supabase] Usando localStorage:', e.message);
        sbDisponible = false;
    }
}

async function saveSelections() {
    // 1. localStorage siempre primero
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(photoSelections));
    } catch(e) {
        showToast('Error al guardar. Verifica el espacio del navegador.', 'error');
    }

    // 2. Sincronizar con Supabase en background (no bloqueante)
    if (!sbDisponible) return;
    sbSyncSelections().catch(e => { console.warn('[Supabase] Sync error:', e.message); });
}

async function sbSyncSelections() {
    const snapshot = {...photoSelections}; // snapshot BEFORE any await
    const evento_id = await sbGetEventoId();
    if (!evento_id) return;

    const rows = Object.entries(snapshot).map(([idx, sel]) => ({
        evento_id,
        session_id:  SESSION_ID,
        foto_index:  parseInt(idx),
        impresion:   sel.impresion  || false,
        invitacion:  sel.invitacion || false,
        descartada:  sel.descartada || false,
    }));

    if (rows.length === 0) return;

    await fetch(`${SUPABASE_URL}/rest/v1/selecciones?on_conflict=evento_id,foto_index`, {
        method: 'POST',
        headers: { ...SB_HEADERS, 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(rows)
    });
}

function swipeSaveAndNext() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let hasAnySelection = false;
    document.querySelectorAll('.option-btn').forEach(btn => {
        selectedCategories[btn.dataset.category] = btn.classList.contains('selected');
        if (btn.classList.contains('selected')) hasAnySelection = true;
    });
    if (hasAnySelection) {
        photoSelections[currentPhotoIndex] = selectedCategories;
    } else {
        const idx = currentPhotoIndex;
        delete photoSelections[idx];
        if (sbDisponible) sbDeleteSelection(idx).catch(e => console.warn('[Supabase] Delete:', e.message));
    }
    saveSelections();
    updateCard(currentPhotoIndex);
    updateStats();
    updateFilterButtons();
    navigatePhoto('next');
    showToast('Guardado ✓', 'success');
}

function swipeClearAndNext() {
    if (currentPhotoIndex === null) return;
    const idx = currentPhotoIndex;
    if (photoSelections[idx]) {
        delete photoSelections[idx];
        if (sbDisponible) sbDeleteSelection(idx).catch(e => console.warn('[Supabase] Delete:', e.message));
        saveSelections();
        updateCard(idx);
        updateStats();
        updateFilterButtons();
    }
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    navigatePhoto('next');
    showToast('Selección quitada', 'success');
}

async function sbDeleteSelection(foto_index) {
    const evento_id = await sbGetEventoId();
    if (!evento_id) return;
    await fetch(
        `${SUPABASE_URL}/rest/v1/selecciones?evento_id=eq.${evento_id}&foto_index=eq.${foto_index}`,
        { method: 'DELETE', headers: SB_HEADERS }
    );
}

async function clearAllSelections() {
    if (confirm('¿Estás seguro de que quieres borrar TODAS las selecciones? Esta acción no se puede deshacer.')) {
        // Borrar de Supabase primero
        if (sbDisponible) {
            try {
                const evento_id = await sbGetEventoId();
                if (evento_id) {
                    await fetch(
                        `${SUPABASE_URL}/rest/v1/selecciones?evento_id=eq.${evento_id}`,
                        { method: 'DELETE', headers: SB_HEADERS }
                    );
                }
            } catch(e) { console.warn('[Supabase] Error al borrar:', e.message); }
        }
        photoSelections = {};
        try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
        renderGallery();
        setupLazyLoad();
        updateStats();
        updateFilterButtons();
        showToast('Todas las selecciones han sido eliminadas', 'success');
    }
}

// ========================================
// STATS FUNCTIONS
// ========================================
function getStats() {
    const stats = {
        impresion: 0,
        invitacion: 0,
        descartada: 0,
        sinClasificar: visiblePhotoIndexes.length
    };

    Object.entries(photoSelections).forEach(([index, selection]) => {
        if (!photos[index]) return;
        if (selection.impresion) stats.impresion++;
        if (selection.invitacion) stats.invitacion++;
        if (selection.descartada) stats.descartada++;
    });

    stats.sinClasificar = visiblePhotoIndexes.filter(index => {
        const selection = photoSelections[index] || {};
        return !selection.impresion && !selection.invitacion && !selection.descartada;
    }).length;

    return stats;
}

function updateStats() {
    const stats = getStats();

    document.getElementById('countImpresion').textContent =
        LIMITES.impresion ? `${stats.impresion}/${LIMITES.impresion}` : stats.impresion;
    document.getElementById('countInvitacion').textContent = `${stats.invitacion}/${LIMITES.invitacion}`;
    document.getElementById('countDescartada').textContent = stats.descartada;
    document.getElementById('countSinClasificar').textContent = stats.sinClasificar;

    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    const extraCostDisplay = document.getElementById('extraCostDisplay');
    if (extraCostDisplay) {
        if (fotosAdicionales > 0) {
            extraCostDisplay.style.display = 'block';
            document.getElementById('extraCostAmount').textContent = `$${costoExtra} MXN`;
            document.getElementById('extraCostDetail').textContent = `${fotosAdicionales} foto${fotosAdicionales > 1 ? 's' : ''} adicional${fotosAdicionales > 1 ? 'es' : ''} x $${COSTO_FOTO_ADICIONAL}`;
        } else {
            extraCostDisplay.style.display = 'none';
        }
    }

    const impresionCard = document.querySelector('.stat-card.impresion');
    if (impresionCard) {
        if (stats.impresion > LIMITES.impresion) {
            impresionCard.style.borderColor = '#ff9800';
            impresionCard.style.backgroundColor = 'rgba(255, 152, 0, 0.1)';
        } else if (stats.impresion === LIMITES.impresion) {
            impresionCard.style.borderColor = '#4caf50';
            impresionCard.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
        } else {
            impresionCard.style.borderColor = '';
            impresionCard.style.backgroundColor = '';
        }
    }
}

// ========================================
// GALLERY FUNCTIONS
// ========================================
function renderGallery() {
    const grid = document.getElementById('photosGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (visiblePhotoIndexes.length === 0) {
        grid.innerHTML = '<div class="no-photos-message">Las fotos estarán disponibles después del evento (21 de noviembre de 2026)</div>';
        return;
    }

    photos.forEach((photo, index) => {
        const selection = photoSelections[index] || {};
        const hasAny = selection.impresion || selection.invitacion || selection.descartada;

        const card = document.createElement('div');
        card.className = 'photo-card';
        card.dataset.index = index;

        if (selection.descartada) {
            card.classList.add('has-descartada');
        } else {
            const categories = [];
            if (selection.impresion) categories.push('impresion');
            if (selection.invitacion) categories.push('invitacion');
            if (categories.length > 1) card.classList.add('has-multiple');
            else if (categories.length === 1) card.classList.add(`has-${categories[0]}`);
        }

        let badgesHTML = '';
        if (hasAny) {
            badgesHTML = '<div class="photo-badges">';
            if (selection.impresion) badgesHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
            if (selection.invitacion) badgesHTML += '<span class="badge badge-invitacion">🖼️ Ampliación</span>';
            if (selection.descartada) badgesHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
            badgesHTML += '</div>';
        }

        const displayNumber = `Foto ${photoNumber(index)}`;
        const mediaHTML = `
            <div class="photo-image-container">
                <img data-src="${thumbOf(photo)}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E" alt="${displayNumber}" class="lazy-img">
            </div>
        `;

        card.innerHTML = `
            ${mediaHTML}
            <div class="photo-number">${displayNumber}</div>
            ${badgesHTML}
        `;

        card.addEventListener('click', () => openModal(index));
        grid.appendChild(card);
    });

    applyFilter();
}

// ========================================
// LAZY LOADER CON COLA (máx 4 concurrentes)
// ========================================
let lazyObserver = null;
let lazyQueue = [];
let lazyActive = 0;
const LAZY_MAX = 4;

function lazyLoadNext() {
    while (lazyActive < LAZY_MAX && lazyQueue.length > 0) {
        const img = lazyQueue.shift();
        if (!img.dataset.src || img.classList.contains('lazy-loaded')) continue;
        lazyActive++;
        img.onload = img.onerror = () => { lazyActive--; lazyLoadNext(); };
        img.src = img.dataset.src;
        img.classList.add('lazy-loaded');
    }
}

function setupLazyLoad() {
    if (lazyObserver) lazyObserver.disconnect();
    lazyQueue = [];
    lazyActive = 0;

    lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                lazyObserver.unobserve(img);
                if (!img.classList.contains('lazy-loaded')) {
                    lazyQueue.push(img);
                    lazyLoadNext();
                }
            }
        });
    }, { rootMargin: '300px 0px' });

    document.querySelectorAll('img.lazy-img:not(.lazy-loaded)').forEach(img => {
        lazyObserver.observe(img);
    });
}

// ========================================
// FILTER FUNCTIONS
// ========================================
function applyFilter() {
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach(card => {
        const index = parseInt(card.dataset.index);
        const selection = photoSelections[index] || {};
        let show = false;
        switch (currentFilter) {
            case 'all': show = true; break;
            case 'impresion': show = selection.impresion === true; break;
            case 'invitacion': show = selection.invitacion === true; break;
            case 'descartada': show = selection.descartada === true; break;
            case 'sin-clasificar': show = !selection.impresion && !selection.invitacion && !selection.descartada; break;
        }
        card.classList.toggle('hidden', !show);
    });
}

function setFilter(filter) {
    currentFilter = filter;
    applyFilter();
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    try { localStorage.setItem(KEY_FILTER, filter); } catch (e) {}
}

function updateFilterButtons() {
    const stats = getStats();
    const btnAll = document.getElementById('btnFilterAll');
    const btnImpresion = document.getElementById('btnFilterImpresion');
    const btnInvitacion = document.getElementById('btnFilterInvitacion');
    const btnDescartada = document.getElementById('btnFilterDescartada');
    const btnSinClasificar = document.getElementById('btnFilterSinClasificar');

    if (btnAll) btnAll.textContent = `Todas (${visiblePhotoIndexes.length})`;
    if (btnImpresion) btnImpresion.textContent = `Impresión (${stats.impresion})`;
    if (btnInvitacion) btnInvitacion.textContent = `Ampliación (${stats.invitacion})`;
    if (btnDescartada) btnDescartada.textContent = `Descartadas (${stats.descartada})`;
    if (btnSinClasificar) btnSinClasificar.textContent = `Sin Clasificar (${stats.sinClasificar})`;
}

// ========================================
// MODAL FUNCTIONS
// ========================================
function openModal(index) {
    if (!photos[index]) return;
    currentPhotoIndex = index;
    try { localStorage.setItem(KEY_LAST, index); } catch (e) {}
    const modal = document.getElementById('photoModal');
    const modalPhotoNumber = document.getElementById('modalPhotoNumber');

    const photo = photos[index];
    const displayNumber = `Foto ${photoNumber(index)}`;

    modalPhotoNumber.textContent = displayNumber;
    document.getElementById('modalImage').src = photo;
    document.getElementById('modalImage').alt = displayNumber;

    const selection = photoSelections[index] || {};
    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        btn.classList.toggle('selected', selection[category] === true);
    });

    modal.classList.add('active');
    updateNavigationButtons();
    modalOpen = true;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    modalOpen = false;
    currentPhotoIndex = null;
}

function navigatePhoto(direction) {
    if (currentPhotoIndex === null) return;
    const position = visiblePhotoIndexes.indexOf(currentPhotoIndex);
    if (position < 0 || !visiblePhotoIndexes.length) return;
    const step = direction === 'next' ? 1 : -1;
    const newIndex = visiblePhotoIndexes[(position + step + visiblePhotoIndexes.length) % visiblePhotoIndexes.length];
    saveCurrentSelections();
    openModal(newIndex);
}

function saveCurrentSelections() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let hasAnySelection = false;
    document.querySelectorAll(".option-btn").forEach(btn => {
        const category = btn.dataset.category;
        const isSelected = btn.classList.contains("selected");
        selectedCategories[category] = isSelected;
        if (isSelected) hasAnySelection = true;
    });
    if (hasAnySelection) {
        photoSelections[currentPhotoIndex] = selectedCategories;
    } else {
        delete photoSelections[currentPhotoIndex];
    }
    saveSelections();
    updateStats();
    updateFilterButtons();
}

function updateNavigationButtons() {
    const btnPrev = document.getElementById("btnPrevPhoto");
    const btnNext = document.getElementById("btnNextPhoto");
    if (btnPrev && btnNext) {
        btnPrev.disabled = false;
        btnNext.disabled = false;
    }
}

function updateCard(index) {
    const card = document.querySelector(`.photo-card[data-index="${index}"]`);
    if (!card) return;
    const selection = photoSelections[index] || {};
    const hasAny = selection.impresion || selection.invitacion || selection.descartada;
    card.className = 'photo-card';
    if (selection.descartada) {
        card.classList.add('has-descartada');
    } else {
        const cats = [];
        if (selection.impresion) cats.push('impresion');
        if (selection.invitacion) cats.push('invitacion');
        if (cats.length > 1) card.classList.add('has-multiple');
        else if (cats.length === 1) card.classList.add(`has-${cats[0]}`);
    }
    const existing = card.querySelector('.photo-badges');
    if (existing) existing.remove();
    if (hasAny) {
        const badges = document.createElement('div');
        badges.className = 'photo-badges';
        if (selection.impresion) badges.innerHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
        if (selection.invitacion) badges.innerHTML += '<span class="badge badge-invitacion">🖼️ Ampliación</span>';
        if (selection.descartada) badges.innerHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
        card.appendChild(badges);
    }
    let show = false;
    switch (currentFilter) {
        case 'all': show = true; break;
        case 'impresion': show = selection.impresion === true; break;
        case 'invitacion': show = selection.invitacion === true; break;
        case 'descartada': show = selection.descartada === true; break;
        case 'sin-clasificar': show = !selection.impresion && !selection.invitacion && !selection.descartada; break;
    }
    card.classList.toggle('hidden', !show);
}

function saveModalSelection() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let hasAnySelection = false;
    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        const isSelected = btn.classList.contains('selected');
        selectedCategories[category] = isSelected;
        if (isSelected) hasAnySelection = true;
    });
    if (hasAnySelection) {
        photoSelections[currentPhotoIndex] = selectedCategories;
    } else {
        delete photoSelections[currentPhotoIndex];
        if (sbDisponible) sbDeleteSelection(currentPhotoIndex).catch(e => console.warn('[Supabase] Delete:', e.message));
    }
    saveSelections();
    updateCard(currentPhotoIndex);
    updateStats();
    updateFilterButtons();
    closeModal();
    showToast('Selección guardada correctamente', 'success');
}

// ========================================
// EXPORT FUNCTIONS
// ========================================
function generateTextSummary(detalle = false) {
    const stats = getStats();
    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    let summary = '💍 SELECCIÓN DE FOTOS - BODA JENNIFER & CARLOS\n';
    summary += '═══════════════════════════════════════════════════\n\n';
    summary += `📋 SEGÚN CONTRATO:\n`;
    summary += `   📸 Impresión incluida: ${LIMITES.impresion} fotos\n\n`;
    summary += `📊 RESUMEN ACTUAL:\n`;
    summary += `   Total de fotos disponibles: ${visiblePhotoIndexes.length}\n`;
    summary += `   📸 Para impresión: ${stats.impresion}/${LIMITES.impresion} ${stats.impresion === LIMITES.impresion ? '✓' : stats.impresion > LIMITES.impresion ? '⚠️ ADICIONALES' : ''}\n`;
    summary += `   🖼️ Para ampliación: ${stats.invitacion}/${LIMITES.invitacion}\n`;
    summary += `   ❌ Descartadas: ${stats.descartada}\n`;
    summary += `   ⭕ Sin clasificar: ${stats.sinClasificar}\n\n`;

    if (fotosAdicionales > 0) {
        summary += `💰 COSTO ADICIONAL:\n`;
        summary += `   Fotos adicionales: ${fotosAdicionales}\n`;
        summary += `   Costo por foto: $${COSTO_FOTO_ADICIONAL} MXN\n`;
        summary += `   TOTAL ADICIONAL: $${costoExtra} MXN\n\n`;
    }

    if (detalle) {
        const lista = (cat) => photos.map((p, i) => ({ p, i }))
            .filter(({ i }) => photoSelections[i] && photoSelections[i][cat])
            .map(({ p, i }) => `   Foto ${photoNumber(i)} (${fileOf(p)})`).join('\n') || '   (ninguna)';
        summary += `📸 FOTOS PARA IMPRESIÓN:\n${lista('impresion')}\n\n`;
        summary += `🖼️ FOTO PARA AMPLIACIÓN:\n${lista('invitacion')}\n\n`;
    }
    summary += `\n📅 Generado el: ${new Date().toLocaleString('es-MX')}\n`;
    return summary;
}

function copyToClipboard() {
    const summary = generateTextSummary();
    navigator.clipboard.writeText(summary).then(() => {
        showToast('Resumen copiado al portapapeles', 'success');
    }).catch(() => {
        showToast('No se pudo copiar. Selecciona el texto manualmente.', 'error');
    });
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type}`;
    setTimeout(() => { toast.classList.add('show'); }, 100);
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// ========================================
// EVENT LISTENERS
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    setupLazyLoad();
    updateStats();
    updateFilterButtons();
    loadSelections();

    const savedFilter = localStorage.getItem(KEY_FILTER);
    if (savedFilter) setFilter(savedFilter);
    const savedScroll = parseInt(localStorage.getItem(KEY_SCROLL) || '0');
    if (savedScroll > 0) {
        requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, savedScroll)));
    }

    document.getElementById('btnFilterAll')?.addEventListener('click', () => setFilter('all'));
    document.getElementById('btnFilterImpresion')?.addEventListener('click', () => setFilter('impresion'));
    document.getElementById('btnFilterInvitacion')?.addEventListener('click', () => setFilter('invitacion'));
    document.getElementById('btnFilterDescartada')?.addEventListener('click', () => setFilter('descartada'));
    document.getElementById('btnFilterSinClasificar')?.addEventListener('click', () => setFilter('sin-clasificar'));

    document.getElementById('btnExport')?.addEventListener('click', () => {
        const text = generateTextSummary(true);
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url  = URL.createObjectURL(blob);
        const a    = document.createElement('a');
        a.href     = url;
        a.download = 'seleccion-fotos-guadalupe-luis.txt';
        a.click();
        URL.revokeObjectURL(url);
    });
    document.getElementById('btnShare')?.addEventListener('click', copyToClipboard);
    document.getElementById('btnClear')?.addEventListener('click', clearAllSelections);

    document.querySelector('.modal-close')?.addEventListener('click', closeModal);
    document.getElementById('btnCancelSelection')?.addEventListener('click', closeModal);
    document.getElementById('btnSaveSelection')?.addEventListener('click', saveModalSelection);

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => btn.classList.toggle('selected'));
    });

    const photoModal = document.getElementById('photoModal');
    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target.id === 'photoModal') closeModal();
        });
        photoModal.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        photoModal.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            const deltaY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) swipeSaveAndNext();
                else swipeClearAndNext();
            }
        }, { passive: true });
    }

    document.getElementById('btnPrevPhoto')?.addEventListener('click', () => navigatePhoto('prev'));
    document.getElementById('btnNextPhoto')?.addEventListener('click', () => navigatePhoto('next'));

    // Polling: sincronizar con otros usuarios cada 30 segundos
    if (sbDisponible) {
        setInterval(() => { if (!modalOpen) loadSelections(true); }, 30000);
    }

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('photoModal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'Enter') saveModalSelection();
            else if (e.key === 'ArrowLeft') navigatePhoto('prev');
            else if (e.key === 'ArrowRight') navigatePhoto('next');
        }
    });
});

window.addEventListener('scroll', () => {
    if (modalOpen) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    }, 300);
}, { passive: true });

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        saveSelections();
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    }
});

window.addEventListener('beforeunload', () => {
    saveSelections();
    try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ========================================
// DOWNLOAD FUNCTIONS
// ========================================
async function downloadCurrentPhoto() {
    if (currentPhotoIndex === null) return;
    const url = photos[currentPhotoIndex];
    if (!url) return;
    const filename = fileOf(url) + '.jpg';
    showToast('Descargando...', 'success');
    try {
        const resp = await fetch(url, { mode: 'cors' });
        const blob = await resp.blob();
        let finalBlob = blob;
        if (!blob.type.includes('jpeg') && !blob.type.includes('jpg')) {
            const bmp = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bmp.width; canvas.height = bmp.height;
            canvas.getContext('2d').drawImage(bmp, 0, 0);
            finalBlob = await new Promise(function(res){ canvas.toBlob(res, 'image/jpeg', 0.95); });
        }
        const a = document.createElement('a');
        const objUrl = URL.createObjectURL(finalBlob);
        a.href = objUrl; a.download = filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function(){ URL.revokeObjectURL(objUrl); }, 2000);
        sbRegistrarVisita('descarga');
        showToast('Descargando ' + filename, 'success');
    } catch(e) {
        window.open(url, '_blank');
        showToast('Abriendo foto...', 'success');
    }
}

function downloadAndClose() {
    downloadCurrentPhoto();
    closeModal();
}

// Inyectar botones de descarga en el modal al cargar
(function injectDownloadButtons(){
    function tryInject(){
        var actions = document.querySelector('.modal-actions');
        if (!actions) return;
        if (document.getElementById('btnDownloadClose')) return;
        var btnDlClose = document.createElement('button');
        btnDlClose.id = 'btnDownloadClose';
        btnDlClose.className = 'btn';
        btnDlClose.textContent = '\u2B07 Descargar y Cerrar';
        btnDlClose.style.cssText = 'background:#6c5ce7;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDlClose.addEventListener('click', downloadAndClose);
        var btnDl = document.createElement('button');
        btnDl.id = 'btnDownloadPhoto';
        btnDl.className = 'btn';
        btnDl.textContent = '\u2B07 JPG';
        btnDl.style.cssText = 'background:#0984e3;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDl.addEventListener('click', downloadCurrentPhoto);
        actions.insertBefore(btnDlClose, actions.firstChild);
        actions.insertBefore(btnDl, btnDlClose);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tryInject);
    else tryInject();
})();
