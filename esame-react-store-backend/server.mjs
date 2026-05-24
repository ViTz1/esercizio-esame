import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const PORT = Number(process.env.PORT || 3333);
const HOST = process.env.HOST || "127.0.0.1";
const ADMIN_TOKEN = "exam-admin-token";
const SESSION_HEADER = "x-session-id";

const categories = [
  {
    id: "cat-notebook",
    name: "Notebook",
    slug: "notebook",
    description: "Portatili per studio, lavoro e produttività.",
    icon: "laptop"
  },
  {
    id: "cat-smartphone",
    name: "Smartphone",
    slug: "smartphone",
    description: "Telefoni Android e iOS con accessori inclusi.",
    icon: "phone"
  },
  {
    id: "cat-audio",
    name: "Audio",
    slug: "audio",
    description: "Cuffie, speaker e microfoni per ogni ambiente.",
    icon: "headphones"
  },
  {
    id: "cat-accessori",
    name: "Accessori",
    slug: "accessori",
    description: "Periferiche, cavi, hub, tastiere e mouse.",
    icon: "keyboard"
  },
  {
    id: "cat-monitor",
    name: "Monitor",
    slug: "monitor",
    description: "Display per gaming, ufficio e grafica.",
    icon: "display"
  }
];

let products = [
  {
    id: "prd-1001",
    name: "AsterBook Pro 14",
    slug: "asterbook-pro-14",
    categoryId: "cat-notebook",
    brand: "Aster",
    price: 1199.99,
    oldPrice: 1399.99,
    stock: 8,
    rating: 4.8,
    reviewsCount: 126,
    featured: true,
    tags: ["studenti", "lavoro", "ssd"],
    shortDescription: "Notebook leggero con display 14 pollici e SSD veloce.",
    description: "AsterBook Pro 14 è pensato per chi vuole un computer portatile compatto, solido e adatto allo sviluppo front-end, allo studio e alla produttività quotidiana.",
    specs: {
      cpu: "Intel Core Ultra 5",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: "14\" IPS 2.2K",
      battery: "12 ore"
    },
    createdAt: "2026-01-12T10:00:00.000Z"
  },
  {
    id: "prd-1002",
    name: "AsterBook Air 13",
    slug: "asterbook-air-13",
    categoryId: "cat-notebook",
    brand: "Aster",
    price: 899.5,
    oldPrice: null,
    stock: 15,
    rating: 4.5,
    reviewsCount: 84,
    featured: false,
    tags: ["leggero", "università"],
    shortDescription: "Portatile compatto per appunti, navigazione e lavoro leggero.",
    description: "Un notebook sottile e silenzioso, ideale per chi si sposta spesso e vuole un dispositivo affidabile senza rinunciare all'autonomia.",
    specs: {
      cpu: "AMD Ryzen 5",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: "13.3\" IPS Full HD",
      battery: "14 ore"
    },
    createdAt: "2026-02-03T09:30:00.000Z"
  },
  {
    id: "prd-1003",
    name: "DevStation 15",
    slug: "devstation-15",
    categoryId: "cat-notebook",
    brand: "Northbyte",
    price: 1499.0,
    oldPrice: 1699.0,
    stock: 5,
    rating: 4.9,
    reviewsCount: 57,
    featured: true,
    tags: ["sviluppo", "performance", "linux-ready"],
    shortDescription: "Notebook potente per sviluppo, virtualizzazione e multitasking.",
    description: "DevStation 15 offre prestazioni elevate per ambienti di sviluppo moderni, build pesanti, container e workflow da web developer.",
    specs: {
      cpu: "Intel Core Ultra 7",
      ram: "32 GB",
      storage: "1 TB SSD",
      display: "15.6\" OLED 2.8K",
      battery: "10 ore"
    },
    createdAt: "2026-03-15T08:00:00.000Z"
  },
  {
    id: "prd-1004",
    name: "PixelWay X8",
    slug: "pixelway-x8",
    categoryId: "cat-smartphone",
    brand: "PixelWay",
    price: 699.99,
    oldPrice: 799.99,
    stock: 21,
    rating: 4.6,
    reviewsCount: 211,
    featured: true,
    tags: ["fotocamera", "5g", "oled"],
    shortDescription: "Smartphone 5G con display OLED e fotocamera avanzata.",
    description: "PixelWay X8 combina un comparto fotografico versatile con un'interfaccia fluida e una batteria pensata per durare tutta la giornata.",
    specs: {
      display: "6.4\" OLED 120 Hz",
      storage: "256 GB",
      camera: "50 MP + 12 MP",
      battery: "4800 mAh",
      connectivity: "5G"
    },
    createdAt: "2026-01-22T11:00:00.000Z"
  },
  {
    id: "prd-1005",
    name: "PixelWay Lite 6",
    slug: "pixelway-lite-6",
    categoryId: "cat-smartphone",
    brand: "PixelWay",
    price: 329.99,
    oldPrice: null,
    stock: 34,
    rating: 4.2,
    reviewsCount: 95,
    featured: false,
    tags: ["economico", "5g"],
    shortDescription: "Smartphone equilibrato con ottimo rapporto qualità-prezzo.",
    description: "Un telefono semplice ma completo, adatto a chi cerca affidabilità, buona autonomia e connettività moderna senza spendere troppo.",
    specs: {
      display: "6.5\" LCD 90 Hz",
      storage: "128 GB",
      camera: "48 MP",
      battery: "5000 mAh",
      connectivity: "5G"
    },
    createdAt: "2026-04-10T13:15:00.000Z"
  },
  {
    id: "prd-1006",
    name: "Orion Phone Max",
    slug: "orion-phone-max",
    categoryId: "cat-smartphone",
    brand: "Orion",
    price: 999.0,
    oldPrice: 1099.0,
    stock: 9,
    rating: 4.7,
    reviewsCount: 173,
    featured: true,
    tags: ["premium", "video", "oled"],
    shortDescription: "Smartphone premium per video, foto e produttività mobile.",
    description: "Orion Phone Max punta su schermo, fotocamera e materiali premium per offrire un'esperienza completa in mobilità.",
    specs: {
      display: "6.8\" OLED 120 Hz",
      storage: "512 GB",
      camera: "64 MP + 12 MP + 12 MP",
      battery: "5100 mAh",
      connectivity: "5G"
    },
    createdAt: "2026-03-02T12:00:00.000Z"
  },
  {
    id: "prd-1007",
    name: "WavePods Studio",
    slug: "wavepods-studio",
    categoryId: "cat-audio",
    brand: "Wave",
    price: 249.99,
    oldPrice: 299.99,
    stock: 28,
    rating: 4.6,
    reviewsCount: 302,
    featured: true,
    tags: ["anc", "bluetooth", "studio"],
    shortDescription: "Cuffie wireless con cancellazione attiva del rumore.",
    description: "WavePods Studio sono cuffie over-ear pensate per concentrazione, musica e chiamate, con modalità trasparenza e lunga autonomia.",
    specs: {
      type: "Over-ear",
      battery: "40 ore",
      noiseCancelling: "ANC ibrida",
      connection: "Bluetooth 5.3",
      weight: "260 g"
    },
    createdAt: "2026-02-18T10:30:00.000Z"
  },
  {
    id: "prd-1008",
    name: "Wave Mini Speaker",
    slug: "wave-mini-speaker",
    categoryId: "cat-audio",
    brand: "Wave",
    price: 79.99,
    oldPrice: null,
    stock: 0,
    rating: 4.1,
    reviewsCount: 44,
    featured: false,
    tags: ["portable", "bluetooth"],
    shortDescription: "Speaker Bluetooth compatto resistente agli schizzi.",
    description: "Piccolo, robusto e facile da trasportare, perfetto per ascoltare musica in casa o all'aperto.",
    specs: {
      type: "Speaker portatile",
      battery: "18 ore",
      waterproof: "IPX5",
      connection: "Bluetooth 5.2",
      weight: "420 g"
    },
    createdAt: "2026-01-05T16:00:00.000Z"
  },
  {
    id: "prd-1009",
    name: "ClearMic USB",
    slug: "clearmic-usb",
    categoryId: "cat-audio",
    brand: "ClearSound",
    price: 119.0,
    oldPrice: 149.0,
    stock: 13,
    rating: 4.4,
    reviewsCount: 62,
    featured: false,
    tags: ["streaming", "usb", "podcast"],
    shortDescription: "Microfono USB per call, streaming e registrazioni pulite.",
    description: "ClearMic USB è plug-and-play e offre una resa vocale chiara per lezioni online, meeting, podcast e registrazioni desktop.",
    specs: {
      type: "Condensatore USB",
      pattern: "Cardioide",
      connection: "USB-C",
      stand: "Incluso",
      monitoring: "Jack 3.5 mm"
    },
    createdAt: "2026-04-18T11:45:00.000Z"
  },
  {
    id: "prd-1010",
    name: "KeyFlow MX",
    slug: "keyflow-mx",
    categoryId: "cat-accessori",
    brand: "KeyFlow",
    price: 139.99,
    oldPrice: null,
    stock: 18,
    rating: 4.7,
    reviewsCount: 147,
    featured: true,
    tags: ["meccanica", "wireless", "layout-it"],
    shortDescription: "Tastiera meccanica wireless con layout italiano.",
    description: "KeyFlow MX offre switch tattili, retroilluminazione regolabile e connessione multipla per passare rapidamente tra computer diversi.",
    specs: {
      layout: "Italiano",
      switches: "Tattili",
      connection: "Bluetooth / USB-C",
      battery: "120 ore",
      backlight: "Bianca"
    },
    createdAt: "2026-03-28T10:10:00.000Z"
  },
  {
    id: "prd-1011",
    name: "Mouse Glide Pro",
    slug: "mouse-glide-pro",
    categoryId: "cat-accessori",
    brand: "KeyFlow",
    price: 69.99,
    oldPrice: 89.99,
    stock: 42,
    rating: 4.3,
    reviewsCount: 119,
    featured: false,
    tags: ["wireless", "ergonomico"],
    shortDescription: "Mouse wireless ergonomico con sensore preciso.",
    description: "Mouse adatto a lavoro e gaming leggero, con forma comoda e profili DPI configurabili.",
    specs: {
      dpi: "12000",
      connection: "2.4 GHz / Bluetooth",
      battery: "90 ore",
      weight: "86 g",
      buttons: "6"
    },
    createdAt: "2026-02-27T14:20:00.000Z"
  },
  {
    id: "prd-1012",
    name: "Hub Dock USB-C 8 in 1",
    slug: "hub-dock-usb-c-8-in-1",
    categoryId: "cat-accessori",
    brand: "Northbyte",
    price: 89.99,
    oldPrice: null,
    stock: 33,
    rating: 4.5,
    reviewsCount: 88,
    featured: false,
    tags: ["usb-c", "hdmi", "ethernet"],
    shortDescription: "Hub USB-C con HDMI, Ethernet, USB e lettore SD.",
    description: "Dock compatta per trasformare un notebook sottile in una postazione completa, con uscita video e rete cablata.",
    specs: {
      ports: "8",
      video: "HDMI 4K",
      network: "Gigabit Ethernet",
      power: "PD 100W",
      cardReader: "SD / microSD"
    },
    createdAt: "2026-04-06T15:00:00.000Z"
  },
  {
    id: "prd-1013",
    name: "VisionDesk 27 QHD",
    slug: "visiondesk-27-qhd",
    categoryId: "cat-monitor",
    brand: "VisionDesk",
    price: 279.99,
    oldPrice: 329.99,
    stock: 17,
    rating: 4.4,
    reviewsCount: 77,
    featured: true,
    tags: ["qhd", "ufficio", "ips"],
    shortDescription: "Monitor 27 pollici QHD per produttività e multitasking.",
    description: "VisionDesk 27 QHD aumenta lo spazio di lavoro e offre colori stabili per ufficio, studio e sviluppo web.",
    specs: {
      size: "27\"",
      resolution: "2560x1440",
      panel: "IPS",
      refreshRate: "75 Hz",
      ports: "HDMI / DisplayPort"
    },
    createdAt: "2026-03-07T10:00:00.000Z"
  },
  {
    id: "prd-1014",
    name: "GameView 32 Curved",
    slug: "gameview-32-curved",
    categoryId: "cat-monitor",
    brand: "VisionDesk",
    price: 449.0,
    oldPrice: 529.0,
    stock: 6,
    rating: 4.6,
    reviewsCount: 66,
    featured: false,
    tags: ["gaming", "curvo", "144hz"],
    shortDescription: "Monitor curvo 32 pollici con refresh rate elevato.",
    description: "Display immersivo per gaming e contenuti multimediali, con pannello ampio e tempo di risposta ridotto.",
    specs: {
      size: "32\"",
      resolution: "2560x1440",
      panel: "VA curved",
      refreshRate: "165 Hz",
      ports: "2x HDMI / DisplayPort"
    },
    createdAt: "2026-01-30T09:00:00.000Z"
  },
  {
    id: "prd-1015",
    name: "CreatorView 4K 27",
    slug: "creatorview-4k-27",
    categoryId: "cat-monitor",
    brand: "Northbyte",
    price: 599.99,
    oldPrice: null,
    stock: 4,
    rating: 4.8,
    reviewsCount: 38,
    featured: false,
    tags: ["4k", "grafica", "usb-c"],
    shortDescription: "Monitor 4K con USB-C per grafica, foto e video.",
    description: "CreatorView 4K 27 è indicato per chi lavora con immagini, interfacce e contenuti visuali ad alta risoluzione.",
    specs: {
      size: "27\"",
      resolution: "3840x2160",
      panel: "IPS",
      refreshRate: "60 Hz",
      ports: "USB-C / HDMI / DisplayPort"
    },
    createdAt: "2026-04-22T08:40:00.000Z"
  },
  {
    id: "prd-1016",
    name: "Cable Pack USB-C",
    slug: "cable-pack-usb-c",
    categoryId: "cat-accessori",
    brand: "CableOne",
    price: 24.99,
    oldPrice: null,
    stock: 55,
    rating: 4.0,
    reviewsCount: 39,
    featured: false,
    tags: ["usb-c", "ricarica"],
    shortDescription: "Set di cavi USB-C rinforzati per ricarica e dati.",
    description: "Pacchetto con tre cavi di lunghezze diverse, adatto a telefono, tablet, notebook e accessori.",
    specs: {
      pieces: "3",
      length: "1m / 1.5m / 2m",
      power: "100W",
      data: "USB 2.0",
      material: "Nylon intrecciato"
    },
    createdAt: "2026-02-11T08:10:00.000Z"
  },
  {
    id: "prd-1017",
    name: "Stand Laptop Fold",
    slug: "stand-laptop-fold",
    categoryId: "cat-accessori",
    brand: "DeskMate",
    price: 39.99,
    oldPrice: 49.99,
    stock: 26,
    rating: 4.2,
    reviewsCount: 52,
    featured: false,
    tags: ["ergonomia", "alluminio"],
    shortDescription: "Supporto pieghevole in alluminio per notebook.",
    description: "Migliora postura, aerazione e ordine sulla scrivania, con struttura stabile e richiudibile.",
    specs: {
      material: "Alluminio",
      compatibility: "11-16 pollici",
      weight: "320 g",
      foldable: "Sì",
      color: "Silver"
    },
    createdAt: "2026-05-03T10:00:00.000Z"
  },
  {
    id: "prd-1018",
    name: "DeskLamp Smart",
    slug: "desklamp-smart",
    categoryId: "cat-accessori",
    brand: "DeskMate",
    price: 59.99,
    oldPrice: null,
    stock: 19,
    rating: 4.1,
    reviewsCount: 41,
    featured: false,
    tags: ["scrivania", "led", "smart"],
    shortDescription: "Lampada LED da scrivania con temperatura colore regolabile.",
    description: "Illuminazione regolabile per studio e lavoro, con modalità lettura e timer automatico.",
    specs: {
      light: "LED",
      colorTemperature: "2700K-6500K",
      dimmer: "Touch",
      usb: "Porta di ricarica",
      timer: "45 minuti"
    },
    createdAt: "2026-04-26T09:25:00.000Z"
  },
  {
    id: "prd-1019",
    name: "SoundBar Desk 2.0",
    slug: "soundbar-desk-2-0",
    categoryId: "cat-audio",
    brand: "ClearSound",
    price: 99.99,
    oldPrice: 119.99,
    stock: 11,
    rating: 4.3,
    reviewsCount: 58,
    featured: false,
    tags: ["desktop", "bluetooth", "usb"],
    shortDescription: "Soundbar compatta da scrivania con doppia connessione.",
    description: "Soluzione audio ordinata per PC e monitor, con Bluetooth e ingresso USB per installazione semplice.",
    specs: {
      power: "24W",
      channels: "2.0",
      connection: "Bluetooth / USB / AUX",
      controls: "Manopola frontale",
      width: "42 cm"
    },
    createdAt: "2026-01-17T13:00:00.000Z"
  },
  {
    id: "prd-1020",
    name: "Tablet Note 11",
    slug: "tablet-note-11",
    categoryId: "cat-smartphone",
    brand: "Orion",
    price: 459.0,
    oldPrice: null,
    stock: 14,
    rating: 4.4,
    reviewsCount: 73,
    featured: false,
    tags: ["tablet", "penna", "studio"],
    shortDescription: "Tablet 11 pollici con penna per appunti e disegno leggero.",
    description: "Dispositivo versatile per prendere appunti, consultare documenti, guardare lezioni e lavorare in mobilità.",
    specs: {
      display: "11\" 2K",
      storage: "128 GB",
      pen: "Inclusa",
      battery: "8200 mAh",
      connectivity: "Wi-Fi 6"
    },
    createdAt: "2026-03-19T10:30:00.000Z"
  },
  {
    id: "prd-1021",
    name: "Mini PC Cube i5",
    slug: "mini-pc-cube-i5",
    categoryId: "cat-notebook",
    brand: "Northbyte",
    price: 649.99,
    oldPrice: 749.99,
    stock: 7,
    rating: 4.5,
    reviewsCount: 49,
    featured: false,
    tags: ["mini-pc", "ufficio", "silenzioso"],
    shortDescription: "Mini PC compatto per ufficio, studio e postazioni leggere.",
    description: "Soluzione desktop compatta e silenziosa, ideale quando si vuole risparmiare spazio senza rinunciare alle porte principali.",
    specs: {
      cpu: "Intel Core i5",
      ram: "16 GB",
      storage: "512 GB SSD",
      ports: "HDMI / USB-C / Ethernet",
      os: "Windows 11 Pro"
    },
    createdAt: "2026-02-24T08:30:00.000Z"
  },
  {
    id: "prd-1022",
    name: "Webcam Focus 2K",
    slug: "webcam-focus-2k",
    categoryId: "cat-accessori",
    brand: "ClearSound",
    price: 74.99,
    oldPrice: null,
    stock: 23,
    rating: 4.2,
    reviewsCount: 61,
    featured: false,
    tags: ["webcam", "call", "2k"],
    shortDescription: "Webcam 2K con autofocus e copri-obiettivo.",
    description: "Pensata per meeting, lezioni online e streaming base, con immagine nitida e installazione immediata.",
    specs: {
      resolution: "2K",
      fps: "30 fps",
      focus: "Autofocus",
      microphone: "Doppio microfono",
      privacy: "Cover integrata"
    },
    createdAt: "2026-05-09T12:10:00.000Z"
  },
  {
    id: "prd-1023",
    name: "PowerBank Max 20000",
    slug: "powerbank-max-20000",
    categoryId: "cat-accessori",
    brand: "CableOne",
    price: 49.99,
    oldPrice: 59.99,
    stock: 31,
    rating: 4.3,
    reviewsCount: 102,
    featured: false,
    tags: ["powerbank", "usb-c", "viaggio"],
    shortDescription: "Power bank da 20000 mAh con ricarica rapida USB-C.",
    description: "Batteria esterna capiente per smartphone, tablet e accessori, con display percentuale e doppia uscita.",
    specs: {
      capacity: "20000 mAh",
      input: "USB-C",
      output: "USB-C / USB-A",
      power: "30W",
      display: "Percentuale"
    },
    createdAt: "2026-04-02T11:30:00.000Z"
  },
  {
    id: "prd-1024",
    name: "Router Home AX3000",
    slug: "router-home-ax3000",
    categoryId: "cat-accessori",
    brand: "NetHouse",
    price: 129.99,
    oldPrice: 159.99,
    stock: 10,
    rating: 4.5,
    reviewsCount: 68,
    featured: false,
    tags: ["wifi-6", "router", "casa"],
    shortDescription: "Router Wi‑Fi 6 per casa e piccoli uffici.",
    description: "Router dual-band con copertura stabile, gestione semplificata e porte Gigabit per dispositivi cablati.",
    specs: {
      wifi: "Wi-Fi 6 AX3000",
      bands: "Dual band",
      ports: "4x Gigabit LAN",
      security: "WPA3",
      app: "Gestione mobile"
    },
    createdAt: "2026-03-11T16:45:00.000Z"
  }
];

const reviews = [
  { id: "rev-1", productId: "prd-1001", author: "Giulia", rating: 5, comment: "Ottimo per lavorare fuori casa, molto leggero.", createdAt: "2026-03-01T09:10:00.000Z" },
  { id: "rev-2", productId: "prd-1001", author: "Marco", rating: 4, comment: "Display molto buono, ventole quasi sempre silenziose.", createdAt: "2026-03-09T15:20:00.000Z" },
  { id: "rev-3", productId: "prd-1003", author: "Elena", rating: 5, comment: "Perfetto per sviluppo e macchine virtuali.", createdAt: "2026-04-08T12:20:00.000Z" },
  { id: "rev-4", productId: "prd-1004", author: "Davide", rating: 5, comment: "Foto eccellenti anche con poca luce.", createdAt: "2026-04-14T18:00:00.000Z" },
  { id: "rev-5", productId: "prd-1007", author: "Sara", rating: 4, comment: "ANC molto valida e comode per diverse ore.", createdAt: "2026-02-22T10:15:00.000Z" },
  { id: "rev-6", productId: "prd-1010", author: "Luca", rating: 5, comment: "Tastiera solida, layout italiano finalmente fatto bene.", createdAt: "2026-05-01T17:10:00.000Z" },
  { id: "rev-7", productId: "prd-1013", author: "Anna", rating: 4, comment: "Buon monitor per codice e documenti affiancati.", createdAt: "2026-04-19T08:40:00.000Z" }
];

const coupons = [
  { code: "STUDENT10", type: "percentage", value: 10, minSubtotal: 100 },
  { code: "FREESHIP", type: "shipping", value: 6.99, minSubtotal: 80 },
  { code: "EXAM25", type: "fixed", value: 25, minSubtotal: 250 }
];

const carts = new Map();
const orders = new Map();

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Session-Id",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function sendText(res, statusCode, body, contentType = "text/plain; charset=utf-8") {
  res.writeHead(statusCode, {
    "Content-Type": contentType,
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Session-Id",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function sendError(res, statusCode, code, message, details = null) {
  sendJson(res, statusCode, {
    success: false,
    error: {
      code,
      message,
      details
    }
  });
}

function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function getCategoryById(categoryId) {
  return categories.find((category) => category.id === categoryId) || null;
}

function enrichProduct(product) {
  const category = getCategoryById(product.categoryId);
  return {
    ...product,
    category,
    imageUrl: `/assets/products/${product.id}.svg`,
    isAvailable: product.stock > 0,
    discountPercentage: product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0
  };
}

function getSessionId(req) {
  const headerSession = req.headers[SESSION_HEADER];
  return String(headerSession || "guest-session").trim() || "guest-session";
}

function getCart(sessionId) {
  if (!carts.has(sessionId)) {
    carts.set(sessionId, {
      sessionId,
      items: [],
      couponCode: null,
      updatedAt: new Date().toISOString()
    });
  }

  return carts.get(sessionId);
}

function buildCartResponse(cart) {
  const items = cart.items
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.productId);

      if (!product) {
        return null;
      }

      const enrichedProduct = enrichProduct(product);
      const quantity = Math.min(Number(item.quantity), product.stock);
      const lineTotal = Number((enrichedProduct.price * quantity).toFixed(2));

      return {
        productId: product.id,
        quantity,
        unitPrice: enrichedProduct.price,
        lineTotal,
        product: enrichedProduct
      };
    })
    .filter(Boolean);

  const subtotal = Number(items.reduce((total, item) => total + item.lineTotal, 0).toFixed(2));
  const shipping = subtotal <= 0 || subtotal >= 80 ? 0 : 6.99;
  const coupon = coupons.find((candidate) => candidate.code === cart.couponCode) || null;
  let discount = 0;

  if (coupon && subtotal >= coupon.minSubtotal) {
    if (coupon.type === "percentage") {
      discount = Number((subtotal * (coupon.value / 100)).toFixed(2));
    }

    if (coupon.type === "fixed") {
      discount = Math.min(coupon.value, subtotal);
    }

    if (coupon.type === "shipping") {
      discount = Math.min(coupon.value, shipping);
    }
  }

  const total = Number(Math.max(subtotal + shipping - discount, 0).toFixed(2));

  return {
    sessionId: cart.sessionId,
    items,
    couponCode: cart.couponCode,
    totals: {
      subtotal,
      shipping,
      discount,
      total,
      currency: "EUR"
    },
    updatedAt: cart.updatedAt
  };
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";

    req.on("data", (chunk) => {
      data += chunk;

      if (data.length > 1_000_000) {
        reject(new Error("PAYLOAD_TOO_LARGE"));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (!data) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });

    req.on("error", reject);
  });
}

function paginate(items, page, limit) {
  const safePage = Math.max(Number(page) || 1, 1);
  const safeLimit = Math.min(Math.max(Number(limit) || 8, 1), 50);
  const totalItems = items.length;
  const totalPages = Math.max(Math.ceil(totalItems / safeLimit), 1);
  const start = (safePage - 1) * safeLimit;

  return {
    data: items.slice(start, start + safeLimit),
    pagination: {
      page: safePage,
      limit: safeLimit,
      totalItems,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPreviousPage: safePage > 1
    }
  };
}

function sortProducts(items, sort) {
  const sorted = [...items];

  switch (sort) {
    case "price_asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price_desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating_desc":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "name_asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    default:
      return sorted;
  }
}

function validateProductPayload(payload, partial = false) {
  const errors = [];
  const requiredFields = ["name", "categoryId", "brand", "price", "stock", "shortDescription", "description"];

  if (!partial) {
    for (const field of requiredFields) {
      if (payload[field] === undefined || payload[field] === null || payload[field] === "") {
        errors.push(`${field} è obbligatorio.`);
      }
    }
  }

  if (payload.name !== undefined && String(payload.name).trim().length < 3) {
    errors.push("name deve contenere almeno 3 caratteri.");
  }

  if (payload.categoryId !== undefined && !categories.some((category) => category.id === payload.categoryId)) {
    errors.push("categoryId non valido.");
  }

  if (payload.price !== undefined && (!Number.isFinite(Number(payload.price)) || Number(payload.price) <= 0)) {
    errors.push("price deve essere un numero maggiore di 0.");
  }

  if (payload.stock !== undefined && (!Number.isInteger(Number(payload.stock)) || Number(payload.stock) < 0)) {
    errors.push("stock deve essere un intero maggiore o uguale a 0.");
  }

  return errors;
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function requireAdmin(req, res) {
  const authorization = String(req.headers.authorization || "");
  const token = authorization.replace(/^Bearer\s+/i, "").trim();

  if (token !== ADMIN_TOKEN) {
    sendError(res, 401, "UNAUTHORIZED", "Operazione riservata. Usa Authorization: Bearer exam-admin-token.");
    return false;
  }

  return true;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));
}

function validateCheckoutPayload(payload, cartResponse) {
  const errors = [];
  const customer = payload.customer || {};

  if (!cartResponse.items.length) {
    errors.push("Il carrello è vuoto.");
  }

  if (!String(customer.firstName || "").trim()) {
    errors.push("customer.firstName è obbligatorio.");
  }

  if (!String(customer.lastName || "").trim()) {
    errors.push("customer.lastName è obbligatorio.");
  }

  if (!isEmail(customer.email)) {
    errors.push("customer.email non è valido.");
  }

  if (!String(customer.address || "").trim()) {
    errors.push("customer.address è obbligatorio.");
  }

  if (!String(customer.city || "").trim()) {
    errors.push("customer.city è obbligatorio.");
  }

  if (!String(customer.zip || "").trim()) {
    errors.push("customer.zip è obbligatorio.");
  }

  if (!String(payload.paymentMethod || "").trim()) {
    errors.push("paymentMethod è obbligatorio.");
  }

  for (const item of cartResponse.items) {
    if (item.quantity > item.product.stock) {
      errors.push(`Stock insufficiente per ${item.product.name}.`);
    }
  }

  return errors;
}

function buildProductSvg(product) {
  const category = getCategoryById(product.categoryId);
  const palette = {
    "cat-notebook": ["#0f172a", "#38bdf8"],
    "cat-smartphone": ["#111827", "#a78bfa"],
    "cat-audio": ["#18181b", "#fb7185"],
    "cat-accessori": ["#1f2937", "#facc15"],
    "cat-monitor": ["#020617", "#34d399"]
  };
  const [background, accent] = palette[product.categoryId] || ["#111827", "#e5e7eb"];
  const title = product.name.replace(/[&<>]/g, "");
  const categoryName = (category?.name || "Prodotto").replace(/[&<>]/g, "");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600" role="img" aria-label="${title}">
  <rect width="900" height="600" fill="${background}"/>
  <circle cx="760" cy="110" r="160" fill="${accent}" opacity="0.22"/>
  <circle cx="140" cy="520" r="190" fill="${accent}" opacity="0.16"/>
  <rect x="120" y="120" width="660" height="360" rx="36" fill="#ffffff" opacity="0.08"/>
  <rect x="160" y="165" width="580" height="270" rx="24" fill="#ffffff" opacity="0.12"/>
  <path d="M220 395h460l48 68H172l48-68Z" fill="#ffffff" opacity="0.18"/>
  <text x="450" y="260" fill="#ffffff" font-family="Arial, sans-serif" font-size="54" font-weight="700" text-anchor="middle">${title}</text>
  <text x="450" y="324" fill="${accent}" font-family="Arial, sans-serif" font-size="30" font-weight="700" text-anchor="middle">${categoryName}</text>
  <text x="450" y="372" fill="#ffffff" opacity="0.78" font-family="Arial, sans-serif" font-size="24" text-anchor="middle">€ ${product.price.toFixed(2)}</text>
</svg>`;
}

async function handleRequest(req, res) {
  if (req.method === "OPTIONS") {
    sendText(res, 204, "");
    return;
  }

  const requestUrl = new URL(req.url || "/", `http://${req.headers.host || `${HOST}:${PORT}`}`);
  const path = requestUrl.pathname;
  const method = req.method || "GET";
  const delay = Math.min(Number(requestUrl.searchParams.get("_delay") || 0), 3000);

  if (delay > 0) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  try {
    if (method === "GET" && path === "/") {
      sendJson(res, 200, {
        success: true,
        data: {
          name: "Exam Store API",
          version: "1.0.0",
          documentation: "/api/docs",
          health: "/api/health"
        }
      });
      return;
    }

    if (method === "GET" && path === "/api/docs") {
      sendJson(res, 200, {
        success: true,
        data: {
          message: "Apri il file API_DOCUMENTATION.md incluso nello zip per la documentazione completa.",
          baseUrl: `http://${HOST}:${PORT}`,
          sessionHeader: "X-Session-Id",
          adminAuthorization: "Authorization: Bearer exam-admin-token"
        }
      });
      return;
    }

    if (method === "GET" && path === "/api/health") {
      sendJson(res, 200, {
        success: true,
        data: {
          status: "ok",
          timestamp: new Date().toISOString()
        }
      });
      return;
    }

    if (method === "GET" && path === "/api/meta") {
      const availableProducts = products.filter((product) => product.stock > 0).length;
      const featuredProducts = products.filter((product) => product.featured).length;
      const brands = [...new Set(products.map((product) => product.brand))].sort();
      const minPrice = Math.min(...products.map((product) => product.price));
      const maxPrice = Math.max(...products.map((product) => product.price));

      sendJson(res, 200, {
        success: true,
        data: {
          currency: "EUR",
          productsCount: products.length,
          availableProducts,
          featuredProducts,
          categoriesCount: categories.length,
          brands,
          priceRange: {
            min: minPrice,
            max: maxPrice
          },
          sortOptions: ["price_asc", "price_desc", "rating_desc", "name_asc", "newest"]
        }
      });
      return;
    }

    if (method === "GET" && path === "/api/categories") {
      const categoriesWithCount = categories.map((category) => ({
        ...category,
        productsCount: products.filter((product) => product.categoryId === category.id).length
      }));

      sendJson(res, 200, {
        success: true,
        data: categoriesWithCount
      });
      return;
    }

    if (method === "GET" && path === "/api/products") {
      const search = normalizeText(requestUrl.searchParams.get("search"));
      const category = normalizeText(requestUrl.searchParams.get("category"));
      const brand = normalizeText(requestUrl.searchParams.get("brand"));
      const minPriceParam = requestUrl.searchParams.get("minPrice");
      const maxPriceParam = requestUrl.searchParams.get("maxPrice");
      const minPrice = minPriceParam === null || minPriceParam === "" ? null : Number(minPriceParam);
      const maxPrice = maxPriceParam === null || maxPriceParam === "" ? null : Number(maxPriceParam);
      const featured = requestUrl.searchParams.get("featured");
      const inStock = requestUrl.searchParams.get("inStock");
      const sort = requestUrl.searchParams.get("sort") || "";
      const page = requestUrl.searchParams.get("page") || "1";
      const limit = requestUrl.searchParams.get("limit") || "8";

      let filteredProducts = products.filter((product) => {
        const productCategory = getCategoryById(product.categoryId);
        const haystack = normalizeText([
          product.name,
          product.brand,
          product.shortDescription,
          product.description,
          product.tags.join(" "),
          productCategory?.name,
          productCategory?.slug
        ].join(" "));

        if (search && !haystack.includes(search)) {
          return false;
        }

        if (category && productCategory?.slug !== category && normalizeText(product.categoryId) !== category) {
          return false;
        }

        if (brand && normalizeText(product.brand) !== brand) {
          return false;
        }

        if (minPrice !== null && Number.isFinite(minPrice) && product.price < minPrice) {
          return false;
        }

        if (maxPrice !== null && Number.isFinite(maxPrice) && product.price > maxPrice) {
          return false;
        }

        if (featured === "true" && !product.featured) {
          return false;
        }

        if (inStock === "true" && product.stock <= 0) {
          return false;
        }

        return true;
      });

      filteredProducts = sortProducts(filteredProducts, sort).map(enrichProduct);
      const result = paginate(filteredProducts, page, limit);

      sendJson(res, 200, {
        success: true,
        data: result.data,
        pagination: result.pagination,
        filters: {
          search: search || null,
          category: category || null,
          brand: brand || null,
          minPrice: minPrice !== null && Number.isFinite(minPrice) ? minPrice : null,
          maxPrice: maxPrice !== null && Number.isFinite(maxPrice) ? maxPrice : null,
          featured: featured === "true" ? true : null,
          inStock: inStock === "true" ? true : null,
          sort: sort || null
        }
      });
      return;
    }

    if (method === "GET" && path.startsWith("/api/products/")) {
      const identifier = decodeURIComponent(path.replace("/api/products/", ""));
      const product = products.find((candidate) => candidate.id === identifier || candidate.slug === identifier);

      if (!product) {
        sendError(res, 404, "PRODUCT_NOT_FOUND", "Prodotto non trovato.");
        return;
      }

      const related = products
        .filter((candidate) => candidate.categoryId === product.categoryId && candidate.id !== product.id)
        .slice(0, 4)
        .map(enrichProduct);

      sendJson(res, 200, {
        success: true,
        data: {
          ...enrichProduct(product),
          reviews: reviews.filter((review) => review.productId === product.id),
          related
        }
      });
      return;
    }

    if (method === "GET" && path === "/api/reviews") {
      const productId = requestUrl.searchParams.get("productId");
      const filteredReviews = productId ? reviews.filter((review) => review.productId === productId) : reviews;

      sendJson(res, 200, {
        success: true,
        data: filteredReviews
      });
      return;
    }

    if (method === "GET" && path === "/api/coupons") {
      sendJson(res, 200, {
        success: true,
        data: coupons.map((coupon) => ({
          code: coupon.code,
          type: coupon.type,
          value: coupon.value,
          minSubtotal: coupon.minSubtotal
        }))
      });
      return;
    }

    if (method === "GET" && path.startsWith("/assets/products/")) {
      const productId = path.replace("/assets/products/", "").replace(/\.svg$/i, "");
      const product = products.find((candidate) => candidate.id === productId);

      if (!product) {
        sendError(res, 404, "ASSET_NOT_FOUND", "Immagine non trovata.");
        return;
      }

      sendText(res, 200, buildProductSvg(product), "image/svg+xml; charset=utf-8");
      return;
    }

    if (method === "GET" && path === "/api/cart") {
      const cart = getCart(getSessionId(req));

      sendJson(res, 200, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "POST" && path === "/api/cart/items") {
      const payload = await parseBody(req);
      const productId = String(payload.productId || "").trim();
      const quantity = Number(payload.quantity || 1);
      const product = products.find((candidate) => candidate.id === productId);

      if (!product) {
        sendError(res, 404, "PRODUCT_NOT_FOUND", "Prodotto non trovato.");
        return;
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        sendError(res, 400, "INVALID_QUANTITY", "quantity deve essere un intero maggiore di 0.");
        return;
      }

      if (product.stock <= 0) {
        sendError(res, 409, "OUT_OF_STOCK", "Il prodotto non è disponibile.");
        return;
      }

      const cart = getCart(getSessionId(req));
      const existingItem = cart.items.find((item) => item.productId === productId);
      const requestedQuantity = existingItem ? existingItem.quantity + quantity : quantity;

      if (requestedQuantity > product.stock) {
        sendError(res, 409, "INSUFFICIENT_STOCK", `Puoi aggiungere al massimo ${product.stock} pezzi.`);
        return;
      }

      if (existingItem) {
        existingItem.quantity = requestedQuantity;
      } else {
        cart.items.push({ productId, quantity });
      }

      cart.updatedAt = new Date().toISOString();

      sendJson(res, 201, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "PATCH" && path.startsWith("/api/cart/items/")) {
      const productId = decodeURIComponent(path.replace("/api/cart/items/", ""));
      const payload = await parseBody(req);
      const quantity = Number(payload.quantity);
      const product = products.find((candidate) => candidate.id === productId);

      if (!product) {
        sendError(res, 404, "PRODUCT_NOT_FOUND", "Prodotto non trovato.");
        return;
      }

      if (!Number.isInteger(quantity) || quantity < 0) {
        sendError(res, 400, "INVALID_QUANTITY", "quantity deve essere un intero maggiore o uguale a 0.");
        return;
      }

      if (quantity > product.stock) {
        sendError(res, 409, "INSUFFICIENT_STOCK", `La quantità massima disponibile è ${product.stock}.`);
        return;
      }

      const cart = getCart(getSessionId(req));
      const existingItem = cart.items.find((item) => item.productId === productId);

      if (!existingItem) {
        sendError(res, 404, "CART_ITEM_NOT_FOUND", "Prodotto non presente nel carrello.");
        return;
      }

      if (quantity === 0) {
        cart.items = cart.items.filter((item) => item.productId !== productId);
      } else {
        existingItem.quantity = quantity;
      }

      cart.updatedAt = new Date().toISOString();

      sendJson(res, 200, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "DELETE" && path.startsWith("/api/cart/items/")) {
      const productId = decodeURIComponent(path.replace("/api/cart/items/", ""));
      const cart = getCart(getSessionId(req));
      cart.items = cart.items.filter((item) => item.productId !== productId);
      cart.updatedAt = new Date().toISOString();

      sendJson(res, 200, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "DELETE" && path === "/api/cart") {
      const cart = getCart(getSessionId(req));
      cart.items = [];
      cart.couponCode = null;
      cart.updatedAt = new Date().toISOString();

      sendJson(res, 200, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "POST" && path === "/api/cart/coupon") {
      const payload = await parseBody(req);
      const code = String(payload.code || "").trim().toUpperCase();
      const coupon = coupons.find((candidate) => candidate.code === code);

      if (!coupon) {
        sendError(res, 404, "COUPON_NOT_FOUND", "Coupon non trovato.");
        return;
      }

      const cart = getCart(getSessionId(req));
      const cartResponse = buildCartResponse(cart);

      if (cartResponse.totals.subtotal < coupon.minSubtotal) {
        sendError(res, 409, "COUPON_MIN_SUBTOTAL", `Il coupon richiede un subtotale minimo di € ${coupon.minSubtotal}.`);
        return;
      }

      cart.couponCode = coupon.code;
      cart.updatedAt = new Date().toISOString();

      sendJson(res, 200, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "DELETE" && path === "/api/cart/coupon") {
      const cart = getCart(getSessionId(req));
      cart.couponCode = null;
      cart.updatedAt = new Date().toISOString();

      sendJson(res, 200, {
        success: true,
        data: buildCartResponse(cart)
      });
      return;
    }

    if (method === "POST" && path === "/api/orders") {
      const sessionId = getSessionId(req);
      const cart = getCart(sessionId);
      const cartResponse = buildCartResponse(cart);
      const payload = await parseBody(req);
      const validationErrors = validateCheckoutPayload(payload, cartResponse);

      if (validationErrors.length) {
        sendError(res, 400, "CHECKOUT_VALIDATION_ERROR", "Dati checkout non validi.", validationErrors);
        return;
      }

      for (const item of cartResponse.items) {
        const product = products.find((candidate) => candidate.id === item.productId);
        product.stock -= item.quantity;
      }

      const order = {
        id: `ord-${randomUUID().slice(0, 8)}`,
        status: "confirmed",
        customer: {
          firstName: String(payload.customer.firstName).trim(),
          lastName: String(payload.customer.lastName).trim(),
          email: String(payload.customer.email).trim(),
          phone: String(payload.customer.phone || "").trim(),
          address: String(payload.customer.address).trim(),
          city: String(payload.customer.city).trim(),
          zip: String(payload.customer.zip).trim()
        },
        paymentMethod: String(payload.paymentMethod).trim(),
        notes: String(payload.notes || "").trim(),
        items: cartResponse.items,
        totals: cartResponse.totals,
        createdAt: new Date().toISOString()
      };

      orders.set(order.id, order);
      cart.items = [];
      cart.couponCode = null;
      cart.updatedAt = new Date().toISOString();

      sendJson(res, 201, {
        success: true,
        data: order
      });
      return;
    }

    if (method === "GET" && path.startsWith("/api/orders/")) {
      const orderId = decodeURIComponent(path.replace("/api/orders/", ""));
      const order = orders.get(orderId);

      if (!order) {
        sendError(res, 404, "ORDER_NOT_FOUND", "Ordine non trovato.");
        return;
      }

      sendJson(res, 200, {
        success: true,
        data: order
      });
      return;
    }

    if (method === "POST" && path === "/api/auth/login") {
      const payload = await parseBody(req);
      const email = String(payload.email || "").trim().toLowerCase();
      const password = String(payload.password || "");

      if (email === "admin@exam.local" && password === "Exam123!") {
        sendJson(res, 200, {
          success: true,
          data: {
            token: ADMIN_TOKEN,
            user: {
              id: "usr-admin",
              name: "Exam Admin",
              email: "admin@exam.local",
              role: "admin"
            }
          }
        });
        return;
      }

      sendError(res, 401, "INVALID_CREDENTIALS", "Credenziali non valide.");
      return;
    }

    if (method === "POST" && path === "/api/admin/products") {
      if (!requireAdmin(req, res)) {
        return;
      }

      const payload = await parseBody(req);
      const validationErrors = validateProductPayload(payload);

      if (validationErrors.length) {
        sendError(res, 400, "PRODUCT_VALIDATION_ERROR", "Dati prodotto non validi.", validationErrors);
        return;
      }

      const id = `prd-${randomUUID().slice(0, 8)}`;
      const slugBase = slugify(payload.slug || payload.name);
      const slug = products.some((product) => product.slug === slugBase) ? `${slugBase}-${id.slice(-4)}` : slugBase;
      const product = {
        id,
        name: String(payload.name).trim(),
        slug,
        categoryId: String(payload.categoryId).trim(),
        brand: String(payload.brand).trim(),
        price: Number(Number(payload.price).toFixed(2)),
        oldPrice: payload.oldPrice ? Number(Number(payload.oldPrice).toFixed(2)) : null,
        stock: Number(payload.stock),
        rating: Number(payload.rating || 0),
        reviewsCount: Number(payload.reviewsCount || 0),
        featured: Boolean(payload.featured),
        tags: Array.isArray(payload.tags) ? payload.tags.map(String) : [],
        shortDescription: String(payload.shortDescription).trim(),
        description: String(payload.description).trim(),
        specs: typeof payload.specs === "object" && payload.specs !== null ? payload.specs : {},
        createdAt: new Date().toISOString()
      };

      products.push(product);

      sendJson(res, 201, {
        success: true,
        data: enrichProduct(product)
      });
      return;
    }

    if ((method === "PUT" || method === "PATCH") && path.startsWith("/api/admin/products/")) {
      if (!requireAdmin(req, res)) {
        return;
      }

      const productId = decodeURIComponent(path.replace("/api/admin/products/", ""));
      const productIndex = products.findIndex((candidate) => candidate.id === productId);

      if (productIndex === -1) {
        sendError(res, 404, "PRODUCT_NOT_FOUND", "Prodotto non trovato.");
        return;
      }

      const payload = await parseBody(req);
      const validationErrors = validateProductPayload(payload, method === "PATCH");

      if (validationErrors.length) {
        sendError(res, 400, "PRODUCT_VALIDATION_ERROR", "Dati prodotto non validi.", validationErrors);
        return;
      }

      const currentProduct = products[productIndex];
      const nextProduct = {
        ...currentProduct,
        ...payload,
        id: currentProduct.id,
        slug: payload.slug ? slugify(payload.slug) : currentProduct.slug,
        price: payload.price !== undefined ? Number(Number(payload.price).toFixed(2)) : currentProduct.price,
        oldPrice: payload.oldPrice !== undefined ? (payload.oldPrice ? Number(Number(payload.oldPrice).toFixed(2)) : null) : currentProduct.oldPrice,
        stock: payload.stock !== undefined ? Number(payload.stock) : currentProduct.stock,
        featured: payload.featured !== undefined ? Boolean(payload.featured) : currentProduct.featured,
        createdAt: currentProduct.createdAt
      };

      products[productIndex] = nextProduct;

      sendJson(res, 200, {
        success: true,
        data: enrichProduct(nextProduct)
      });
      return;
    }

    if (method === "DELETE" && path.startsWith("/api/admin/products/")) {
      if (!requireAdmin(req, res)) {
        return;
      }

      const productId = decodeURIComponent(path.replace("/api/admin/products/", ""));
      const exists = products.some((candidate) => candidate.id === productId);

      if (!exists) {
        sendError(res, 404, "PRODUCT_NOT_FOUND", "Prodotto non trovato.");
        return;
      }

      products = products.filter((candidate) => candidate.id !== productId);

      for (const cart of carts.values()) {
        cart.items = cart.items.filter((item) => item.productId !== productId);
        cart.updatedAt = new Date().toISOString();
      }

      sendJson(res, 200, {
        success: true,
        data: {
          deletedProductId: productId
        }
      });
      return;
    }

    sendError(res, 404, "ROUTE_NOT_FOUND", "Endpoint non trovato.");
  } catch (error) {
    if (error.message === "INVALID_JSON") {
      sendError(res, 400, "INVALID_JSON", "Il body della richiesta non contiene JSON valido.");
      return;
    }

    if (error.message === "PAYLOAD_TOO_LARGE") {
      sendError(res, 413, "PAYLOAD_TOO_LARGE", "Il body della richiesta è troppo grande.");
      return;
    }

    console.error(error);
    sendError(res, 500, "INTERNAL_SERVER_ERROR", "Errore interno del server.");
  }
}

const server = createServer(handleRequest);

server.listen(PORT, HOST, () => {
  console.log(`Exam Store API avviata su http://${HOST}:${PORT}`);
  console.log(`Documentazione rapida: http://${HOST}:${PORT}/api/docs`);
});
