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
    "index": 203,
    "file": "img/DSC_0203.webp?v=20261129-1"
  },
  {
    "index": 204,
    "file": "img/DSC_0204.webp?v=20261129-1"
  },
  {
    "index": 205,
    "file": "img/DSC_0205.webp?v=20261129-1"
  },
  {
    "index": 206,
    "file": "img/DSC_0206.webp?v=20261129-1"
  },
  {
    "index": 207,
    "file": "img/DSC_0207.webp?v=20261129-1"
  },
  {
    "index": 208,
    "file": "img/DSC_0208.webp?v=20261129-1"
  },
  {
    "index": 209,
    "file": "img/DSC_0209.webp?v=20261129-1"
  },
  {
    "index": 210,
    "file": "img/DSC_0210.webp?v=20261129-1"
  },
  {
    "index": 211,
    "file": "img/DSC_0211.webp?v=20261129-1"
  },
  {
    "index": 212,
    "file": "img/DSC_0212.webp?v=20261129-1"
  },
  {
    "index": 213,
    "file": "img/DSC_0213.webp?v=20261129-1"
  },
  {
    "index": 214,
    "file": "img/DSC_0214.webp?v=20261129-1"
  },
  {
    "index": 215,
    "file": "img/DSC_0215.webp?v=20261129-1"
  },
  {
    "index": 216,
    "file": "img/DSC_0216.webp?v=20261129-1"
  },
  {
    "index": 217,
    "file": "img/DSC_0217.webp?v=20261129-1"
  },
  {
    "index": 218,
    "file": "img/DSC_0218.webp?v=20261129-1"
  },
  {
    "index": 219,
    "file": "img/DSC_0219.webp?v=20261129-1"
  },
  {
    "index": 220,
    "file": "img/DSC_0220.webp?v=20261129-1"
  },
  {
    "index": 221,
    "file": "img/DSC_0221.webp?v=20261129-1"
  },
  {
    "index": 222,
    "file": "img/DSC_0222.webp?v=20261129-1"
  },
  {
    "index": 223,
    "file": "img/DSC_0223.webp?v=20261129-1"
  },
  {
    "index": 224,
    "file": "img/DSC_0224.webp?v=20261129-1"
  },
  {
    "index": 225,
    "file": "img/DSC_0225.webp?v=20261129-1"
  },
  {
    "index": 226,
    "file": "img/DSC_0226.webp?v=20261129-1"
  },
  {
    "index": 230,
    "file": "img/DSC_0230.webp?v=20261129-1"
  },
  {
    "index": 231,
    "file": "img/DSC_0231.webp?v=20261129-1"
  },
  {
    "index": 240,
    "file": "img/DSC_0240.webp?v=20261129-1"
  },
  {
    "index": 241,
    "file": "img/DSC_0241.webp?v=20261129-1"
  },
  {
    "index": 242,
    "file": "img/DSC_0242.webp?v=20261129-1"
  },
  {
    "index": 243,
    "file": "img/DSC_0243.webp?v=20261129-1"
  },
  {
    "index": 244,
    "file": "img/DSC_0244.webp?v=20261129-1"
  },
  {
    "index": 245,
    "file": "img/DSC_0245.webp?v=20261129-1"
  },
  {
    "index": 246,
    "file": "img/DSC_0246.webp?v=20261129-1"
  },
  {
    "index": 248,
    "file": "img/DSC_0248.webp?v=20261129-1"
  },
  {
    "index": 249,
    "file": "img/DSC_0249.webp?v=20261129-1"
  },
  {
    "index": 250,
    "file": "img/DSC_0250.webp?v=20261129-1"
  },
  {
    "index": 251,
    "file": "img/DSC_0251.webp?v=20261129-1"
  },
  {
    "index": 252,
    "file": "img/DSC_0252.webp?v=20261129-1"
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
    "index": 259,
    "file": "img/DSC_0259.webp?v=20261129-1"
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
    "index": 265,
    "file": "img/DSC_0265.webp?v=20261129-1"
  },
  {
    "index": 267,
    "file": "img/DSC_0267.webp?v=20261129-1"
  },
  {
    "index": 268,
    "file": "img/DSC_0268.webp?v=20261129-1"
  },
  {
    "index": 270,
    "file": "img/DSC_0270.webp?v=20261129-1"
  },
  {
    "index": 272,
    "file": "img/DSC_0272.webp?v=20261129-1"
  },
  {
    "index": 273,
    "file": "img/DSC_0273.webp?v=20261129-1"
  },
  {
    "index": 274,
    "file": "img/DSC_0274.webp?v=20261129-1"
  },
  {
    "index": 275,
    "file": "img/DSC_0275.webp?v=20261129-1"
  },
  {
    "index": 277,
    "file": "img/DSC_0277.webp?v=20261129-1"
  },
  {
    "index": 278,
    "file": "img/DSC_0278.webp?v=20261129-1"
  },
  {
    "index": 279,
    "file": "img/DSC_0279.webp?v=20261129-1"
  },
  {
    "index": 280,
    "file": "img/DSC_0280.webp?v=20261129-1"
  },
  {
    "index": 281,
    "file": "img/DSC_0281.webp?v=20261129-1"
  },
  {
    "index": 282,
    "file": "img/DSC_0282.webp?v=20261129-1"
  },
  {
    "index": 283,
    "file": "img/DSC_0283.webp?v=20261129-1"
  },
  {
    "index": 284,
    "file": "img/DSC_0284.webp?v=20261129-1"
  },
  {
    "index": 285,
    "file": "img/DSC_0285.webp?v=20261129-1"
  },
  {
    "index": 286,
    "file": "img/DSC_0286.webp?v=20261129-1"
  },
  {
    "index": 287,
    "file": "img/DSC_0287.webp?v=20261129-1"
  },
  {
    "index": 288,
    "file": "img/DSC_0288.webp?v=20261129-1"
  },
  {
    "index": 289,
    "file": "img/DSC_0289.webp?v=20261129-1"
  },
  {
    "index": 290,
    "file": "img/DSC_0290.webp?v=20261129-1"
  },
  {
    "index": 291,
    "file": "img/DSC_0291.webp?v=20261129-1"
  },
  {
    "index": 292,
    "file": "img/DSC_0292.webp?v=20261129-1"
  },
  {
    "index": 293,
    "file": "img/DSC_0293.webp?v=20261129-1"
  },
  {
    "index": 294,
    "file": "img/DSC_0294.webp?v=20261129-1"
  },
  {
    "index": 295,
    "file": "img/DSC_0295.webp?v=20261129-1"
  },
  {
    "index": 296,
    "file": "img/DSC_0296.webp?v=20261129-1"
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
    "index": 301,
    "file": "img/DSC_0301.webp?v=20261129-1"
  },
  {
    "index": 304,
    "file": "img/DSC_0304.webp?v=20261129-1"
  },
  {
    "index": 305,
    "file": "img/DSC_0305.webp?v=20261129-1"
  },
  {
    "index": 306,
    "file": "img/DSC_0306.webp?v=20261129-1"
  },
  {
    "index": 307,
    "file": "img/DSC_0307.webp?v=20261129-1"
  },
  {
    "index": 308,
    "file": "img/DSC_0308.webp?v=20261129-1"
  },
  {
    "index": 311,
    "file": "img/DSC_0311.webp?v=20261129-1"
  },
  {
    "index": 312,
    "file": "img/DSC_0312.webp?v=20261129-1"
  },
  {
    "index": 313,
    "file": "img/DSC_0313.webp?v=20261129-1"
  },
  {
    "index": 314,
    "file": "img/DSC_0314.webp?v=20261129-1"
  },
  {
    "index": 315,
    "file": "img/DSC_0315.webp?v=20261129-1"
  },
  {
    "index": 316,
    "file": "img/DSC_0316.webp?v=20261129-1"
  },
  {
    "index": 317,
    "file": "img/DSC_0317.webp?v=20261129-1"
  },
  {
    "index": 318,
    "file": "img/DSC_0318.webp?v=20261129-1"
  },
  {
    "index": 319,
    "file": "img/DSC_0319.webp?v=20261129-1"
  },
  {
    "index": 320,
    "file": "img/DSC_0320.webp?v=20261129-1"
  },
  {
    "index": 321,
    "file": "img/DSC_0321.webp?v=20261129-1"
  },
  {
    "index": 322,
    "file": "img/DSC_0322.webp?v=20261129-1"
  },
  {
    "index": 323,
    "file": "img/DSC_0323.webp?v=20261129-1"
  },
  {
    "index": 324,
    "file": "img/DSC_0324.webp?v=20261129-1"
  },
  {
    "index": 325,
    "file": "img/DSC_0325.webp?v=20261129-1"
  },
  {
    "index": 326,
    "file": "img/DSC_0326.webp?v=20261129-1"
  },
  {
    "index": 327,
    "file": "img/DSC_0327.webp?v=20261129-1"
  },
  {
    "index": 328,
    "file": "img/DSC_0328.webp?v=20261129-1"
  },
  {
    "index": 329,
    "file": "img/DSC_0329.webp?v=20261129-1"
  },
  {
    "index": 330,
    "file": "img/DSC_0330.webp?v=20261129-1"
  },
  {
    "index": 331,
    "file": "img/DSC_0331.webp?v=20261129-1"
  },
  {
    "index": 332,
    "file": "img/DSC_0332.webp?v=20261129-1"
  },
  {
    "index": 333,
    "file": "img/DSC_0333.webp?v=20261129-1"
  },
  {
    "index": 334,
    "file": "img/DSC_0334.webp?v=20261129-1"
  },
  {
    "index": 335,
    "file": "img/DSC_0335.webp?v=20261129-1"
  },
  {
    "index": 336,
    "file": "img/DSC_0336.webp?v=20261129-1"
  },
  {
    "index": 337,
    "file": "img/DSC_0337.webp?v=20261129-1"
  },
  {
    "index": 338,
    "file": "img/DSC_0338.webp?v=20261129-1"
  },
  {
    "index": 340,
    "file": "img/DSC_0340.webp?v=20261129-1"
  },
  {
    "index": 341,
    "file": "img/DSC_0341.webp?v=20261129-1"
  },
  {
    "index": 342,
    "file": "img/DSC_0342.webp?v=20261129-1"
  },
  {
    "index": 343,
    "file": "img/DSC_0343.webp?v=20261129-1"
  },
  {
    "index": 344,
    "file": "img/DSC_0344.webp?v=20261129-1"
  },
  {
    "index": 345,
    "file": "img/DSC_0345.webp?v=20261129-1"
  },
  {
    "index": 346,
    "file": "img/DSC_0346.webp?v=20261129-1"
  },
  {
    "index": 347,
    "file": "img/DSC_0347.webp?v=20261129-1"
  },
  {
    "index": 348,
    "file": "img/DSC_0348.webp?v=20261129-1"
  },
  {
    "index": 350,
    "file": "img/DSC_0350.webp?v=20261129-1"
  },
  {
    "index": 351,
    "file": "img/DSC_0351.webp?v=20261129-1"
  },
  {
    "index": 352,
    "file": "img/DSC_0352.webp?v=20261129-1"
  },
  {
    "index": 353,
    "file": "img/DSC_0353.webp?v=20261129-1"
  },
  {
    "index": 354,
    "file": "img/DSC_0354.webp?v=20261129-1"
  },
  {
    "index": 355,
    "file": "img/DSC_0355.webp?v=20261129-1"
  },
  {
    "index": 357,
    "file": "img/DSC_0357.webp?v=20261129-1"
  },
  {
    "index": 358,
    "file": "img/DSC_0358.webp?v=20261129-1"
  },
  {
    "index": 359,
    "file": "img/DSC_0359.webp?v=20261129-1"
  },
  {
    "index": 360,
    "file": "img/DSC_0360.webp?v=20261129-1"
  },
  {
    "index": 361,
    "file": "img/DSC_0361.webp?v=20261129-1"
  },
  {
    "index": 362,
    "file": "img/DSC_0362.webp?v=20261129-1"
  },
  {
    "index": 363,
    "file": "img/DSC_0363.webp?v=20261129-1"
  },
  {
    "index": 364,
    "file": "img/DSC_0364.webp?v=20261129-1"
  },
  {
    "index": 365,
    "file": "img/DSC_0365.webp?v=20261129-1"
  },
  {
    "index": 366,
    "file": "img/DSC_0366.webp?v=20261129-1"
  },
  {
    "index": 367,
    "file": "img/DSC_0367.webp?v=20261129-1"
  },
  {
    "index": 368,
    "file": "img/DSC_0368.webp?v=20261129-1"
  },
  {
    "index": 369,
    "file": "img/DSC_0369.webp?v=20261129-1"
  },
  {
    "index": 370,
    "file": "img/DSC_0370.webp?v=20261129-1"
  },
  {
    "index": 371,
    "file": "img/DSC_0371.webp?v=20261129-1"
  },
  {
    "index": 372,
    "file": "img/DSC_0372.webp?v=20261129-1"
  },
  {
    "index": 373,
    "file": "img/DSC_0373.webp?v=20261129-1"
  },
  {
    "index": 374,
    "file": "img/DSC_0374.webp?v=20261129-1"
  },
  {
    "index": 375,
    "file": "img/DSC_0375.webp?v=20261129-1"
  },
  {
    "index": 376,
    "file": "img/DSC_0376.webp?v=20261129-1"
  },
  {
    "index": 377,
    "file": "img/DSC_0377.webp?v=20261129-1"
  },
  {
    "index": 378,
    "file": "img/DSC_0378.webp?v=20261129-1"
  },
  {
    "index": 379,
    "file": "img/DSC_0379.webp?v=20261129-1"
  },
  {
    "index": 380,
    "file": "img/DSC_0380.webp?v=20261129-1"
  },
  {
    "index": 381,
    "file": "img/DSC_0381.webp?v=20261129-1"
  },
  {
    "index": 382,
    "file": "img/DSC_0382.webp?v=20261129-1"
  },
  {
    "index": 383,
    "file": "img/DSC_0383.webp?v=20261129-1"
  },
  {
    "index": 384,
    "file": "img/DSC_0384.webp?v=20261129-1"
  },
  {
    "index": 385,
    "file": "img/DSC_0385.webp?v=20261129-1"
  },
  {
    "index": 386,
    "file": "img/DSC_0386.webp?v=20261129-1"
  },
  {
    "index": 387,
    "file": "img/DSC_0387.webp?v=20261129-1"
  },
  {
    "index": 388,
    "file": "img/DSC_0388.webp?v=20261129-1"
  },
  {
    "index": 389,
    "file": "img/DSC_0389.webp?v=20261129-1"
  },
  {
    "index": 390,
    "file": "img/DSC_0390.webp?v=20261129-1"
  },
  {
    "index": 391,
    "file": "img/DSC_0391.webp?v=20261129-1"
  },
  {
    "index": 393,
    "file": "img/DSC_0393.webp?v=20261129-1"
  },
  {
    "index": 397,
    "file": "img/DSC_0397.webp?v=20261129-1"
  },
  {
    "index": 399,
    "file": "img/DSC_0399.webp?v=20261129-1"
  },
  {
    "index": 400,
    "file": "img/DSC_0400.webp?v=20261129-1"
  },
  {
    "index": 401,
    "file": "img/DSC_0401.webp?v=20261129-1"
  },
  {
    "index": 403,
    "file": "img/DSC_0403.webp?v=20261129-1"
  },
  {
    "index": 405,
    "file": "img/DSC_0405.webp?v=20261129-1"
  },
  {
    "index": 406,
    "file": "img/DSC_0406.webp?v=20261129-1"
  },
  {
    "index": 407,
    "file": "img/DSC_0407.webp?v=20261129-1"
  },
  {
    "index": 408,
    "file": "img/DSC_0408.webp?v=20261129-1"
  },
  {
    "index": 409,
    "file": "img/DSC_0409.webp?v=20261129-1"
  },
  {
    "index": 410,
    "file": "img/DSC_0410.webp?v=20261129-1"
  },
  {
    "index": 411,
    "file": "img/DSC_0411.webp?v=20261129-1"
  },
  {
    "index": 412,
    "file": "img/DSC_0412.webp?v=20261129-1"
  },
  {
    "index": 413,
    "file": "img/DSC_0413.webp?v=20261129-1"
  },
  {
    "index": 414,
    "file": "img/DSC_0414.webp?v=20261129-1"
  },
  {
    "index": 415,
    "file": "img/DSC_0415.webp?v=20261129-1"
  },
  {
    "index": 416,
    "file": "img/DSC_0416.webp?v=20261129-1"
  },
  {
    "index": 417,
    "file": "img/DSC_0417.webp?v=20261129-1"
  },
  {
    "index": 418,
    "file": "img/DSC_0418.webp?v=20261129-1"
  },
  {
    "index": 419,
    "file": "img/DSC_0419.webp?v=20261129-1"
  },
  {
    "index": 420,
    "file": "img/DSC_0420.webp?v=20261129-1"
  },
  {
    "index": 421,
    "file": "img/DSC_0421.webp?v=20261129-1"
  },
  {
    "index": 422,
    "file": "img/DSC_0422.webp?v=20261129-1"
  },
  {
    "index": 423,
    "file": "img/DSC_0423.webp?v=20261129-1"
  },
  {
    "index": 424,
    "file": "img/DSC_0424.webp?v=20261129-1"
  },
  {
    "index": 425,
    "file": "img/DSC_0425.webp?v=20261129-1"
  },
  {
    "index": 426,
    "file": "img/DSC_0426.webp?v=20261129-1"
  },
  {
    "index": 427,
    "file": "img/DSC_0427.webp?v=20261129-1"
  },
  {
    "index": 428,
    "file": "img/DSC_0428.webp?v=20261129-1"
  },
  {
    "index": 429,
    "file": "img/DSC_0429.webp?v=20261129-1"
  },
  {
    "index": 430,
    "file": "img/DSC_0430.webp?v=20261129-1"
  },
  {
    "index": 431,
    "file": "img/DSC_0431.webp?v=20261129-1"
  },
  {
    "index": 432,
    "file": "img/DSC_0432.webp?v=20261129-1"
  },
  {
    "index": 433,
    "file": "img/DSC_0433.webp?v=20261129-1"
  },
  {
    "index": 434,
    "file": "img/DSC_0434.webp?v=20261129-1"
  },
  {
    "index": 435,
    "file": "img/DSC_0435.webp?v=20261129-1"
  },
  {
    "index": 436,
    "file": "img/DSC_0436.webp?v=20261129-1"
  },
  {
    "index": 437,
    "file": "img/DSC_0437.webp?v=20261129-1"
  },
  {
    "index": 438,
    "file": "img/DSC_0438.webp?v=20261129-1"
  },
  {
    "index": 439,
    "file": "img/DSC_0439.webp?v=20261129-1"
  },
  {
    "index": 440,
    "file": "img/DSC_0440.webp?v=20261129-1"
  },
  {
    "index": 441,
    "file": "img/DSC_0441.webp?v=20261129-1"
  },
  {
    "index": 442,
    "file": "img/DSC_0442.webp?v=20261129-1"
  },
  {
    "index": 443,
    "file": "img/DSC_0443.webp?v=20261129-1"
  },
  {
    "index": 444,
    "file": "img/DSC_0444.webp?v=20261129-1"
  },
  {
    "index": 445,
    "file": "img/DSC_0445.webp?v=20261129-1"
  },
  {
    "index": 446,
    "file": "img/DSC_0446.webp?v=20261129-1"
  },
  {
    "index": 447,
    "file": "img/DSC_0447.webp?v=20261129-1"
  },
  {
    "index": 448,
    "file": "img/DSC_0448.webp?v=20261129-1"
  },
  {
    "index": 449,
    "file": "img/DSC_0449.webp?v=20261129-1"
  },
  {
    "index": 450,
    "file": "img/DSC_0450.webp?v=20261129-1"
  },
  {
    "index": 451,
    "file": "img/DSC_0451.webp?v=20261129-1"
  },
  {
    "index": 452,
    "file": "img/DSC_0452.webp?v=20261129-1"
  },
  {
    "index": 453,
    "file": "img/DSC_0453.webp?v=20261129-1"
  },
  {
    "index": 454,
    "file": "img/DSC_0454.webp?v=20261129-1"
  },
  {
    "index": 455,
    "file": "img/DSC_0455.webp?v=20261129-1"
  },
  {
    "index": 456,
    "file": "img/DSC_0456.webp?v=20261129-1"
  },
  {
    "index": 457,
    "file": "img/DSC_0457.webp?v=20261129-1"
  },
  {
    "index": 458,
    "file": "img/DSC_0458.webp?v=20261129-1"
  },
  {
    "index": 459,
    "file": "img/DSC_0459.webp?v=20261129-1"
  },
  {
    "index": 460,
    "file": "img/DSC_0460.webp?v=20261129-1"
  },
  {
    "index": 461,
    "file": "img/DSC_0461.webp?v=20261129-1"
  },
  {
    "index": 462,
    "file": "img/DSC_0462.webp?v=20261129-1"
  },
  {
    "index": 463,
    "file": "img/DSC_0463.webp?v=20261129-1"
  },
  {
    "index": 464,
    "file": "img/DSC_0464.webp?v=20261129-1"
  },
  {
    "index": 465,
    "file": "img/DSC_0465.webp?v=20261129-1"
  },
  {
    "index": 466,
    "file": "img/DSC_0466.webp?v=20261129-1"
  },
  {
    "index": 467,
    "file": "img/DSC_0467.webp?v=20261129-1"
  },
  {
    "index": 468,
    "file": "img/DSC_0468.webp?v=20261129-1"
  },
  {
    "index": 469,
    "file": "img/DSC_0469.webp?v=20261129-1"
  },
  {
    "index": 470,
    "file": "img/DSC_0470.webp?v=20261129-1"
  },
  {
    "index": 471,
    "file": "img/DSC_0471.webp?v=20261129-1"
  },
  {
    "index": 472,
    "file": "img/DSC_0472.webp?v=20261129-1"
  },
  {
    "index": 473,
    "file": "img/DSC_0473.webp?v=20261129-1"
  },
  {
    "index": 474,
    "file": "img/DSC_0474.webp?v=20261129-1"
  },
  {
    "index": 475,
    "file": "img/DSC_0475.webp?v=20261129-1"
  },
  {
    "index": 476,
    "file": "img/DSC_0476.webp?v=20261129-1"
  },
  {
    "index": 477,
    "file": "img/DSC_0477.webp?v=20261129-1"
  },
  {
    "index": 478,
    "file": "img/DSC_0478.webp?v=20261129-1"
  },
  {
    "index": 479,
    "file": "img/DSC_0479.webp?v=20261129-1"
  },
  {
    "index": 480,
    "file": "img/DSC_0480.webp?v=20261129-1"
  },
  {
    "index": 481,
    "file": "img/DSC_0481.webp?v=20261129-1"
  },
  {
    "index": 482,
    "file": "img/DSC_0482.webp?v=20261129-1"
  },
  {
    "index": 483,
    "file": "img/DSC_0483.webp?v=20261129-1"
  },
  {
    "index": 484,
    "file": "img/DSC_0484.webp?v=20261129-1"
  },
  {
    "index": 485,
    "file": "img/DSC_0485.webp?v=20261129-1"
  },
  {
    "index": 486,
    "file": "img/DSC_0486.webp?v=20261129-1"
  },
  {
    "index": 487,
    "file": "img/DSC_0487.webp?v=20261129-1"
  },
  {
    "index": 488,
    "file": "img/DSC_0488.webp?v=20261129-1"
  },
  {
    "index": 489,
    "file": "img/DSC_0489.webp?v=20261129-1"
  },
  {
    "index": 490,
    "file": "img/DSC_0490.webp?v=20261129-1"
  },
  {
    "index": 491,
    "file": "img/DSC_0491.webp?v=20261129-1"
  },
  {
    "index": 492,
    "file": "img/DSC_0492.webp?v=20261129-1"
  },
  {
    "index": 493,
    "file": "img/DSC_0493.webp?v=20261129-1"
  },
  {
    "index": 494,
    "file": "img/DSC_0494.webp?v=20261129-1"
  },
  {
    "index": 495,
    "file": "img/DSC_0495.webp?v=20261129-1"
  },
  {
    "index": 496,
    "file": "img/DSC_0496.webp?v=20261129-1"
  },
  {
    "index": 497,
    "file": "img/DSC_0497.webp?v=20261129-1"
  },
  {
    "index": 498,
    "file": "img/DSC_0498.webp?v=20261129-1"
  },
  {
    "index": 499,
    "file": "img/DSC_0499.webp?v=20261129-1"
  },
  {
    "index": 500,
    "file": "img/DSC_0500.webp?v=20261129-1"
  },
  {
    "index": 501,
    "file": "img/DSC_0501.webp?v=20261129-1"
  },
  {
    "index": 502,
    "file": "img/DSC_0502.webp?v=20261129-1"
  },
  {
    "index": 503,
    "file": "img/DSC_0503.webp?v=20261129-1"
  },
  {
    "index": 504,
    "file": "img/DSC_0504.webp?v=20261129-1"
  },
  {
    "index": 505,
    "file": "img/DSC_0505.webp?v=20261129-1"
  },
  {
    "index": 506,
    "file": "img/DSC_0506.webp?v=20261129-1"
  },
  {
    "index": 507,
    "file": "img/DSC_0507.webp?v=20261129-1"
  },
  {
    "index": 508,
    "file": "img/DSC_0508.webp?v=20261129-1"
  },
  {
    "index": 509,
    "file": "img/DSC_0509.webp?v=20261129-1"
  },
  {
    "index": 510,
    "file": "img/DSC_0510.webp?v=20261129-1"
  },
  {
    "index": 511,
    "file": "img/DSC_0511.webp?v=20261129-1"
  },
  {
    "index": 512,
    "file": "img/DSC_0512.webp?v=20261129-1"
  },
  {
    "index": 513,
    "file": "img/DSC_0513.webp?v=20261129-1"
  },
  {
    "index": 514,
    "file": "img/DSC_0514.webp?v=20261129-1"
  },
  {
    "index": 515,
    "file": "img/DSC_0515.webp?v=20261129-1"
  },
  {
    "index": 516,
    "file": "img/DSC_0516.webp?v=20261129-1"
  },
  {
    "index": 517,
    "file": "img/DSC_0517.webp?v=20261129-1"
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
    "index": 520,
    "file": "img/DSC_0520.webp?v=20261129-1"
  },
  {
    "index": 521,
    "file": "img/DSC_0521.webp?v=20261129-1"
  },
  {
    "index": 522,
    "file": "img/DSC_0522.webp?v=20261129-1"
  },
  {
    "index": 523,
    "file": "img/DSC_0523.webp?v=20261129-1"
  },
  {
    "index": 524,
    "file": "img/DSC_0524.webp?v=20261129-1"
  },
  {
    "index": 525,
    "file": "img/DSC_0525.webp?v=20261129-1"
  },
  {
    "index": 526,
    "file": "img/DSC_0526.webp?v=20261129-1"
  },
  {
    "index": 527,
    "file": "img/DSC_0527.webp?v=20261129-1"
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
    "index": 530,
    "file": "img/DSC_0530.webp?v=20261129-1"
  },
  {
    "index": 531,
    "file": "img/DSC_0531.webp?v=20261129-1"
  },
  {
    "index": 532,
    "file": "img/DSC_0532.webp?v=20261129-1"
  },
  {
    "index": 533,
    "file": "img/DSC_0533.webp?v=20261129-1"
  },
  {
    "index": 534,
    "file": "img/DSC_0534.webp?v=20261129-1"
  },
  {
    "index": 535,
    "file": "img/DSC_0535.webp?v=20261129-1"
  },
  {
    "index": 536,
    "file": "img/DSC_0536.webp?v=20261129-1"
  },
  {
    "index": 537,
    "file": "img/DSC_0537.webp?v=20261129-1"
  },
  {
    "index": 538,
    "file": "img/DSC_0538.webp?v=20261129-1"
  },
  {
    "index": 539,
    "file": "img/DSC_0539.webp?v=20261129-1"
  },
  {
    "index": 540,
    "file": "img/DSC_0540.webp?v=20261129-1"
  },
  {
    "index": 541,
    "file": "img/DSC_0541.webp?v=20261129-1"
  },
  {
    "index": 542,
    "file": "img/DSC_0542.webp?v=20261129-1"
  },
  {
    "index": 543,
    "file": "img/DSC_0543.webp?v=20261129-1"
  },
  {
    "index": 544,
    "file": "img/DSC_0544.webp?v=20261129-1"
  },
  {
    "index": 545,
    "file": "img/DSC_0545.webp?v=20261129-1"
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
    "index": 551,
    "file": "img/DSC_0551.webp?v=20261129-1"
  },
  {
    "index": 552,
    "file": "img/DSC_0552.webp?v=20261129-1"
  },
  {
    "index": 553,
    "file": "img/DSC_0553.webp?v=20261129-1"
  },
  {
    "index": 554,
    "file": "img/DSC_0554.webp?v=20261129-1"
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
    "index": 560,
    "file": "img/DSC_0560.webp?v=20261129-1"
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
    "index": 568,
    "file": "img/DSC_0568.webp?v=20261129-1"
  },
  {
    "index": 569,
    "file": "img/DSC_0569.webp?v=20261129-1"
  },
  {
    "index": 570,
    "file": "img/DSC_0570.webp?v=20261129-1"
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
    "index": 573,
    "file": "img/DSC_0573.webp?v=20261129-1"
  },
  {
    "index": 574,
    "file": "img/DSC_0574.webp?v=20261129-1"
  },
  {
    "index": 575,
    "file": "img/DSC_0575.webp?v=20261129-1"
  },
  {
    "index": 576,
    "file": "img/DSC_0576.webp?v=20261129-1"
  },
  {
    "index": 577,
    "file": "img/DSC_0577.webp?v=20261129-1"
  },
  {
    "index": 578,
    "file": "img/DSC_0578.webp?v=20261129-1"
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
    "index": 583,
    "file": "img/DSC_0583.webp?v=20261129-1"
  },
  {
    "index": 584,
    "file": "img/DSC_0584.webp?v=20261129-1"
  },
  {
    "index": 585,
    "file": "img/DSC_0585.webp?v=20261129-1"
  },
  {
    "index": 586,
    "file": "img/DSC_0586.webp?v=20261129-1"
  },
  {
    "index": 587,
    "file": "img/DSC_0587.webp?v=20261129-1"
  },
  {
    "index": 588,
    "file": "img/DSC_0588.webp?v=20261129-1"
  },
  {
    "index": 589,
    "file": "img/DSC_0589.webp?v=20261129-1"
  },
  {
    "index": 590,
    "file": "img/DSC_0590.webp?v=20261129-1"
  },
  {
    "index": 591,
    "file": "img/DSC_0591.webp?v=20261129-1"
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
    "index": 594,
    "file": "img/DSC_0594.webp?v=20261129-1"
  },
  {
    "index": 595,
    "file": "img/DSC_0595.webp?v=20261129-1"
  },
  {
    "index": 596,
    "file": "img/DSC_0596.webp?v=20261129-1"
  },
  {
    "index": 597,
    "file": "img/DSC_0597.webp?v=20261129-1"
  },
  {
    "index": 598,
    "file": "img/DSC_0598.webp?v=20261129-1"
  },
  {
    "index": 599,
    "file": "img/DSC_0599.webp?v=20261129-1"
  },
  {
    "index": 600,
    "file": "img/DSC_0600.webp?v=20261129-1"
  },
  {
    "index": 601,
    "file": "img/DSC_0601.webp?v=20261129-1"
  },
  {
    "index": 602,
    "file": "img/DSC_0602.webp?v=20261129-1"
  },
  {
    "index": 603,
    "file": "img/DSC_0603.webp?v=20261129-1"
  },
  {
    "index": 604,
    "file": "img/DSC_0604.webp?v=20261129-1"
  },
  {
    "index": 605,
    "file": "img/DSC_0605.webp?v=20261129-1"
  },
  {
    "index": 606,
    "file": "img/DSC_0606.webp?v=20261129-1"
  },
  {
    "index": 607,
    "file": "img/DSC_0607.webp?v=20261129-1"
  },
  {
    "index": 608,
    "file": "img/DSC_0608.webp?v=20261129-1"
  },
  {
    "index": 609,
    "file": "img/DSC_0609.webp?v=20261129-1"
  },
  {
    "index": 610,
    "file": "img/DSC_0610.webp?v=20261129-1"
  },
  {
    "index": 611,
    "file": "img/DSC_0611.webp?v=20261129-1"
  },
  {
    "index": 612,
    "file": "img/DSC_0612.webp?v=20261129-1"
  },
  {
    "index": 613,
    "file": "img/DSC_0613.webp?v=20261129-1"
  },
  {
    "index": 614,
    "file": "img/DSC_0614.webp?v=20261129-1"
  },
  {
    "index": 615,
    "file": "img/DSC_0615.webp?v=20261129-1"
  },
  {
    "index": 616,
    "file": "img/DSC_0616.webp?v=20261129-1"
  },
  {
    "index": 617,
    "file": "img/DSC_0617.webp?v=20261129-1"
  },
  {
    "index": 618,
    "file": "img/DSC_0618.webp?v=20261129-1"
  },
  {
    "index": 619,
    "file": "img/DSC_0619.webp?v=20261129-1"
  },
  {
    "index": 620,
    "file": "img/DSC_0620.webp?v=20261129-1"
  },
  {
    "index": 621,
    "file": "img/DSC_0621.webp?v=20261129-1"
  },
  {
    "index": 622,
    "file": "img/DSC_0622.webp?v=20261129-1"
  },
  {
    "index": 623,
    "file": "img/DSC_0623.webp?v=20261129-1"
  },
  {
    "index": 624,
    "file": "img/DSC_0624.webp?v=20261129-1"
  },
  {
    "index": 625,
    "file": "img/DSC_0625.webp?v=20261129-1"
  },
  {
    "index": 626,
    "file": "img/DSC_0626.webp?v=20261129-1"
  },
  {
    "index": 627,
    "file": "img/DSC_0627.webp?v=20261129-1"
  },
  {
    "index": 628,
    "file": "img/DSC_0628.webp?v=20261129-1"
  },
  {
    "index": 629,
    "file": "img/DSC_0629.webp?v=20261129-1"
  },
  {
    "index": 630,
    "file": "img/DSC_0630.webp?v=20261129-1"
  },
  {
    "index": 631,
    "file": "img/DSC_0631.webp?v=20261129-1"
  },
  {
    "index": 632,
    "file": "img/DSC_0632.webp?v=20261129-1"
  },
  {
    "index": 633,
    "file": "img/DSC_0633.webp?v=20261129-1"
  },
  {
    "index": 634,
    "file": "img/DSC_0634.webp?v=20261129-1"
  },
  {
    "index": 635,
    "file": "img/DSC_0635.webp?v=20261129-1"
  },
  {
    "index": 636,
    "file": "img/DSC_0636.webp?v=20261129-1"
  },
  {
    "index": 637,
    "file": "img/DSC_0637.webp?v=20261129-1"
  },
  {
    "index": 638,
    "file": "img/DSC_0638.webp?v=20261129-1"
  },
  {
    "index": 639,
    "file": "img/DSC_0639.webp?v=20261129-1"
  },
  {
    "index": 640,
    "file": "img/DSC_0640.webp?v=20261129-1"
  },
  {
    "index": 641,
    "file": "img/DSC_0641.webp?v=20261129-1"
  },
  {
    "index": 642,
    "file": "img/DSC_0642.webp?v=20261129-1"
  },
  {
    "index": 643,
    "file": "img/DSC_0643.webp?v=20261129-1"
  },
  {
    "index": 644,
    "file": "img/DSC_0644.webp?v=20261129-1"
  },
  {
    "index": 645,
    "file": "img/DSC_0645.webp?v=20261129-1"
  },
  {
    "index": 646,
    "file": "img/DSC_0646.webp?v=20261129-1"
  },
  {
    "index": 647,
    "file": "img/DSC_0647.webp?v=20261129-1"
  },
  {
    "index": 648,
    "file": "img/DSC_0648.webp?v=20261129-1"
  },
  {
    "index": 649,
    "file": "img/DSC_0649.webp?v=20261129-1"
  },
  {
    "index": 650,
    "file": "img/DSC_0650.webp?v=20261129-1"
  },
  {
    "index": 651,
    "file": "img/DSC_0651.webp?v=20261129-1"
  },
  {
    "index": 652,
    "file": "img/DSC_0652.webp?v=20261129-1"
  },
  {
    "index": 653,
    "file": "img/DSC_0653.webp?v=20261129-1"
  },
  {
    "index": 654,
    "file": "img/DSC_0654.webp?v=20261129-1"
  },
  {
    "index": 655,
    "file": "img/DSC_0655.webp?v=20261129-1"
  },
  {
    "index": 656,
    "file": "img/DSC_0656.webp?v=20261129-1"
  },
  {
    "index": 657,
    "file": "img/DSC_0657.webp?v=20261129-1"
  },
  {
    "index": 658,
    "file": "img/DSC_0658.webp?v=20261129-1"
  },
  {
    "index": 659,
    "file": "img/DSC_0659.webp?v=20261129-1"
  },
  {
    "index": 660,
    "file": "img/DSC_0660.webp?v=20261129-1"
  },
  {
    "index": 661,
    "file": "img/DSC_0661.webp?v=20261129-1"
  },
  {
    "index": 662,
    "file": "img/DSC_0662.webp?v=20261129-1"
  },
  {
    "index": 663,
    "file": "img/DSC_0663.webp?v=20261129-1"
  },
  {
    "index": 664,
    "file": "img/DSC_0664.webp?v=20261129-1"
  },
  {
    "index": 665,
    "file": "img/DSC_0665.webp?v=20261129-1"
  },
  {
    "index": 666,
    "file": "img/DSC_0666.webp?v=20261129-1"
  },
  {
    "index": 667,
    "file": "img/DSC_0667.webp?v=20261129-1"
  },
  {
    "index": 668,
    "file": "img/DSC_0668.webp?v=20261129-1"
  },
  {
    "index": 669,
    "file": "img/DSC_0669.webp?v=20261129-1"
  },
  {
    "index": 670,
    "file": "img/DSC_0670.webp?v=20261129-1"
  },
  {
    "index": 671,
    "file": "img/DSC_0671.webp?v=20261129-1"
  },
  {
    "index": 672,
    "file": "img/DSC_0672.webp?v=20261129-1"
  },
  {
    "index": 673,
    "file": "img/DSC_0673.webp?v=20261129-1"
  },
  {
    "index": 674,
    "file": "img/DSC_0674.webp?v=20261129-1"
  },
  {
    "index": 675,
    "file": "img/DSC_0675.webp?v=20261129-1"
  },
  {
    "index": 676,
    "file": "img/DSC_0676.webp?v=20261129-1"
  },
  {
    "index": 677,
    "file": "img/DSC_0677.webp?v=20261129-1"
  },
  {
    "index": 678,
    "file": "img/DSC_0678.webp?v=20261129-1"
  },
  {
    "index": 679,
    "file": "img/DSC_0679.webp?v=20261129-1"
  },
  {
    "index": 680,
    "file": "img/DSC_0680.webp?v=20261129-1"
  },
  {
    "index": 681,
    "file": "img/DSC_0681.webp?v=20261129-1"
  },
  {
    "index": 682,
    "file": "img/DSC_0682.webp?v=20261129-1"
  },
  {
    "index": 683,
    "file": "img/DSC_0683.webp?v=20261129-1"
  },
  {
    "index": 684,
    "file": "img/DSC_0684.webp?v=20261129-1"
  },
  {
    "index": 685,
    "file": "img/DSC_0685.webp?v=20261129-1"
  },
  {
    "index": 686,
    "file": "img/DSC_0686.webp?v=20261129-1"
  },
  {
    "index": 687,
    "file": "img/DSC_0687.webp?v=20261129-1"
  },
  {
    "index": 688,
    "file": "img/DSC_0688.webp?v=20261129-1"
  },
  {
    "index": 689,
    "file": "img/DSC_0689.webp?v=20261129-1"
  },
  {
    "index": 690,
    "file": "img/DSC_0690.webp?v=20261129-1"
  },
  {
    "index": 691,
    "file": "img/DSC_0691.webp?v=20261129-1"
  },
  {
    "index": 692,
    "file": "img/DSC_0692.webp?v=20261129-1"
  },
  {
    "index": 693,
    "file": "img/DSC_0693.webp?v=20261129-1"
  },
  {
    "index": 694,
    "file": "img/DSC_0694.webp?v=20261129-1"
  },
  {
    "index": 695,
    "file": "img/DSC_0695.webp?v=20261129-1"
  },
  {
    "index": 696,
    "file": "img/DSC_0696.webp?v=20261129-1"
  },
  {
    "index": 697,
    "file": "img/DSC_0697.webp?v=20261129-1"
  },
  {
    "index": 698,
    "file": "img/DSC_0698.webp?v=20261129-1"
  },
  {
    "index": 699,
    "file": "img/DSC_0699.webp?v=20261129-1"
  },
  {
    "index": 700,
    "file": "img/DSC_0700.webp?v=20261129-1"
  },
  {
    "index": 701,
    "file": "img/DSC_0701.webp?v=20261129-1"
  },
  {
    "index": 702,
    "file": "img/DSC_0702.webp?v=20261129-1"
  },
  {
    "index": 703,
    "file": "img/DSC_0703.webp?v=20261129-1"
  },
  {
    "index": 704,
    "file": "img/DSC_0704.webp?v=20261129-1"
  },
  {
    "index": 705,
    "file": "img/DSC_0705.webp?v=20261129-1"
  },
  {
    "index": 706,
    "file": "img/DSC_0706.webp?v=20261129-1"
  },
  {
    "index": 707,
    "file": "img/DSC_0707.webp?v=20261129-1"
  },
  {
    "index": 708,
    "file": "img/DSC_0708.webp?v=20261129-1"
  },
  {
    "index": 709,
    "file": "img/DSC_0709.webp?v=20261129-1"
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
  },
  {
    "index": 20001,
    "file": "img/CAP_01_Salida_Casa_02.webp?v=20261202-1"
  },
  {
    "index": 20002,
    "file": "img/CAP_02_Caravana_Camioneta_01.webp?v=20261202-1"
  },
  {
    "index": 20003,
    "file": "img/CAP_03_Llegada_Templo_02.webp?v=20261202-1"
  },
  {
    "index": 20004,
    "file": "img/CAP_04_Bendicion_Entrada_01.webp?v=20261202-1"
  },
  {
    "index": 20005,
    "file": "img/CAP_04_Bendicion_Entrada_02.webp?v=20261202-1"
  },
  {
    "index": 20006,
    "file": "img/CAP_05_Ceremonia_Altar_01.webp?v=20261202-1"
  },
  {
    "index": 20007,
    "file": "img/CAP_05_Ceremonia_Altar_02.webp?v=20261202-1"
  },
  {
    "index": 20008,
    "file": "img/CAP_06_Primer_Plano_Novios_02.webp?v=20261202-1"
  },
  {
    "index": 20009,
    "file": "img/CAP_07_Votos_Mano_01.webp?v=20261202-1"
  },
  {
    "index": 20010,
    "file": "img/CAP_07_Votos_Mano_03.webp?v=20261202-1"
  },
  {
    "index": 20011,
    "file": "img/CAP_08_Anillos_01.webp?v=20261202-1"
  },
  {
    "index": 20012,
    "file": "img/CAP_08_Anillos_02.webp?v=20261202-1"
  },
  {
    "index": 20013,
    "file": "img/CAP_08_Anillos_03.webp?v=20261202-1"
  },
  {
    "index": 20014,
    "file": "img/CAP_09_Arras_01.webp?v=20261202-1"
  },
  {
    "index": 20015,
    "file": "img/CAP_09_Arras_02.webp?v=20261202-1"
  },
  {
    "index": 20016,
    "file": "img/CAP_10_Lazo_Arrodillados_01.webp?v=20261202-1"
  },
  {
    "index": 20017,
    "file": "img/CAP_10_Lazo_Arrodillados_03.webp?v=20261202-1"
  },
  {
    "index": 20018,
    "file": "img/CAP_11_Salida_Arroz_03.webp?v=20261202-1"
  },
  {
    "index": 20019,
    "file": "img/CAP_12_Balneario_Kiosco_01.webp?v=20261202-1"
  },
  {
    "index": 20020,
    "file": "img/CAP_12_Balneario_Kiosco_03.webp?v=20261202-1"
  },
  {
    "index": 20021,
    "file": "img/CAP_13_Balneario_Glorieta_01.webp?v=20261202-1"
  },
  {
    "index": 20022,
    "file": "img/CAP_13_Balneario_Glorieta_02.webp?v=20261202-1"
  },
  {
    "index": 20023,
    "file": "img/CAP_14_Balneario_Lago_Hija_01.webp?v=20261202-1"
  },
  {
    "index": 20024,
    "file": "img/CAP_14_Balneario_Lago_Hija_03.webp?v=20261202-1"
  },
  {
    "index": 20025,
    "file": "img/CAP_15_Balneario_Retrato_02.webp?v=20261202-1"
  },
  {
    "index": 20026,
    "file": "img/CAP_15_Balneario_Retrato_03.webp?v=20261202-1"
  },
  {
    "index": 20027,
    "file": "img/CAP_16_Palabras_Amor_02.webp?v=20261202-1"
  },
  {
    "index": 20028,
    "file": "img/CAP_17_Mesa_Principal_01.webp?v=20261202-1"
  },
  {
    "index": 20029,
    "file": "img/CAP_17_Mesa_Principal_02.webp?v=20261202-1"
  },
  {
    "index": 20030,
    "file": "img/CAP_18_Baile_Damas_Dia_02.webp?v=20261202-1"
  },
  {
    "index": 20031,
    "file": "img/CAP_19_Entrada_Nocturna_01.webp?v=20261202-1"
  },
  {
    "index": 20032,
    "file": "img/CAP_20_Mesa_Hijos_Noche_01.webp?v=20261202-1"
  },
  {
    "index": 20033,
    "file": "img/CAP_20_Mesa_Hijos_Noche_02.webp?v=20261202-1"
  },
  {
    "index": 20034,
    "file": "img/CAP_21_Vals_En_Vivo_01.webp?v=20261202-1"
  },
  {
    "index": 20035,
    "file": "img/CAP_21_Vals_En_Vivo_02.webp?v=20261202-1"
  },
  {
    "index": 20036,
    "file": "img/CAP_21_Vals_En_Vivo_03.webp?v=20261202-1"
  },
  {
    "index": 20037,
    "file": "img/CAP_22_Vals_Chisperos_01.webp?v=20261202-1"
  },
  {
    "index": 20038,
    "file": "img/CAP_22_Vals_Chisperos_03.webp?v=20261202-1"
  },
  {
    "index": 20039,
    "file": "img/CAP_23_Vals_Familiar_01.webp?v=20261202-1"
  },
  {
    "index": 20040,
    "file": "img/CAP_23_Vals_Familiar_02.webp?v=20261202-1"
  },
  {
    "index": 20041,
    "file": "img/CAP_24_Ramo_01.webp?v=20261202-1"
  },
  {
    "index": 20042,
    "file": "img/CAP_24_Ramo_02.webp?v=20261202-1"
  },
  {
    "index": 20043,
    "file": "img/CAP_24_Ramo_03.webp?v=20261202-1"
  },
  {
    "index": 20044,
    "file": "img/CAP_25_Vibora_Mar_02.webp?v=20261202-1"
  },
  {
    "index": 20045,
    "file": "img/CAP_26_La_Liga_01.webp?v=20261202-1"
  },
  {
    "index": 20046,
    "file": "img/CAP_26_La_Liga_02.webp?v=20261202-1"
  },
  {
    "index": 20047,
    "file": "img/CAP_27_Pastel_Brindis_02.webp?v=20261202-1"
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
