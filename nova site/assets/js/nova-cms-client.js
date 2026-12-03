// Prime Nova Strapi-Style CMS İstemci, Şifreli Giriş & Otomatik Türkçe -> İngilizce Çeviri Katmanı
(function () {
  const LS_NEWS_KEY = "nova_cms_news_v1";
  const LS_META_KEY = "nova_cms_meta_v1";
  const LS_AUTH_STORE_KEY = "nova_cms_auth_hash_v2";
  const CHANNEL_NAME = "nova_cms_live_channel";
  const DEFAULT_PORT_URL = "http://localhost:8090";

  const DEFAULT_SEED_AUTH = {
    username: "admin",
    salt: "nova_salt_2026",
    passwordHash: "c654747ed55c096a09dde43eafbe0fe2c46e4771440c39b001d26208a65991db",
    mustChangePassword: true,
    updatedAt: "2026-12-02T17:44:00.000Z"
  };

  try {
    sessionStorage.removeItem("nova_cms_auth_session");
    localStorage.removeItem("nova_cms_auth_session");
    localStorage.removeItem("nova_cms_admin_cred");
  } catch (_) {}

  let unlockedInMemory = false;
  let cachedApiBase = null;
  let lastKnownDiskStamp = null;
  const bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL_NAME) : null;

  // =========================================================================
  // SAF JS SHA-256
  // =========================================================================
  function sha256Hex(asciiOrUtf8Str) {
    const utf8 = new TextEncoder().encode(String(asciiOrUtf8Str));
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];

    const bitLen = utf8.length * 8;
    const padLen = ((utf8.length + 9 + 63) & ~63);
    const buf = new Uint8Array(padLen);
    buf.set(utf8);
    buf[utf8.length] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(padLen - 4, bitLen >>> 0, false);

    const W = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    for (let offset = 0; offset < padLen; offset += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0
      ];
    }
    return H.map((v) => v.toString(16).padStart(8, "0")).join("");
  }

  function getCandidateBases() {
    if (window.location.protocol.startsWith("http")) {
      return ["", DEFAULT_PORT_URL];
    }
    return [DEFAULT_PORT_URL];
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 1500) {
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const resp = await fetch(url, { ...options, signal: ctrl.signal });
      clearTimeout(id);
      return resp;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  }

  async function detectApiBase() {
    if (cachedApiBase !== null) {
      try {
        const r = await fetchWithTimeout(`${cachedApiBase}/api/health`, {}, 900);
        if (r.ok) return cachedApiBase;
      } catch (_) {
        cachedApiBase = null;
      }
    }
    for (const base of getCandidateBases()) {
      try {
        const r = await fetchWithTimeout(`${base}/api/health`, {}, 900);
        if (r.ok) {
          const j = await r.json();
          if (j && j.ok) {
            cachedApiBase = base;
            lastKnownDiskStamp = j.updatedAt || null;
            return base;
          }
        }
      } catch (_) {}
    }
    return null;
  }

  // =========================================================================
  // OTOMATİK TÜRKÇE -> İNGİLİZCE ÇEVİRİ MOTORU (3 KATMANLI: SUNUCU -> TARAYICI -> OFFLINE SÖZLÜK)
  // =========================================================================
  function polishClubEnglish(str) {
    if (!str) return "";
    return String(str)
      .replace(/Prime Nova Spor Kulübü/gi, "Prime Nova Sports Club")
      .replace(/\bPrime Nova SK\b/gi, "Prime Nova SC")
      .replace(/Final Okulları Spor Salonu/gi, "Final Schools Sports Hall")
      .replace(/Final Okulları Kort Alanı/gi, "Final Schools Tennis Courts")
      .replace(/Final Okulları/gi, "Final Schools")
      .replace(/\bGymball\b/gi, "GYMball")
      .replace(/#ZirveBizim/gi, "#WeOwnThePeak")
      .trim();
  }

  function prepClubTermsBeforeTranslate(trText) {
    return String(trText || "")
      .replace(/Final Okulları Spor Salonu/gi, "Final Schools Sports Hall")
      .replace(/Final Okulları Kort Alanı/gi, "Final Schools Tennis Courts")
      .replace(/Final Okulları/gi, "Final Schools")
      .replace(/Prime Nova Spor Kulübü/gi, "Prime Nova Sports Club")
      .replace(/\bPrime Nova SK\b/gi, "Prime Nova SC");
  }

  function offlineSportsDictionaryFallback(trText) {
    if (!trText) return "";
    let s = prepClubTermsBeforeTranslate(trText);
    const dict = [
      [/Prime Nova Basın Ofisi/gi, "Prime Nova Press Office"],
      [/Teknik Koordinatörlük/gi, "Technical Coordination"],
      [/Yönetim Kurulu/gi, "Board of Directors"],
      [/Altyapı Kayıt Ofisi/gi, "Youth Registration Office"],
      [/U18 Erkek Basketbol Takımımız/gi, "Our U18 Men's Basketball Team"],
      [/U16 Erkek Basketbol Takımımız/gi, "Our U16 Men's Basketball Team"],
      [/Kadın Voleybol Takımımız/gi, "Our Women's Volleyball Team"],
      [/Basketbol Takımımız/gi, "Our Basketball Team"],
      [/Voleybol Takımımız/gi, "Our Volleyball Team"],
      [/Tenis Şubemiz/gi, "Our Tennis Department"],
      [/GYMball Şubemiz/gi, "Our GYMball Department"],
      [/DUYURU:/gi, "NOTICE:"],
      [/galibiyetle ayrıldı/gi, "secured the victory"],
      [/mağlup etti/gi, "defeated"],
      [/kazandı/gi, "won"],
      [/antrenman programı/gi, "training schedule"],
      [/antrenman saatleri/gi, "training hours"],
      [/ön kayıt/gi, "pre-registration"],
      [/turnuva/gi, "tournament"],
      [/şampiyon/gi, "champion"],
      [/lider/gi, "leader"]
    ];
    for (const [re, rep] of dict) s = s.replace(re, rep);
    return polishClubEnglish(s);
  }

  async function browserDirectTranslateSingle(trText) {
    if (!trText || !trText.trim()) return "";
    const prepped = prepClubTermsBeforeTranslate(trText);
    // 1) Google GTX Neural Endpoint (Browser CORS-supported)
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=tr&tl=en&dt=t&q=${encodeURIComponent(prepped)}`;
      const resp = await fetchWithTimeout(url, {}, 5000);
      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const joined = data[0].map((seg) => (seg && seg[0]) ? seg[0] : "").join("");
          if (joined.trim()) return polishClubEnglish(joined);
        }
      }
    } catch (_) {}

    // 2) MyMemory Secondary Endpoint
    try {
      const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(prepped.slice(0, 480))}&langpair=tr|en`;
      const resp2 = await fetchWithTimeout(mmUrl, {}, 5000);
      if (resp2.ok) {
        const j2 = await resp2.json();
        if (j2 && j2.responseData && j2.responseData.translatedText) {
          return polishClubEnglish(j2.responseData.translatedText);
        }
      }
    } catch (_) {}

    // 3) Offline Dictionary Fallback
    return offlineSportsDictionaryFallback(trText);
  }

  async function translateContentPreservingMarkdown(trContent) {
    const parts = String(trContent || "").split(/(\r?\n)/);
    const out = [];
    for (const part of parts) {
      if (/^\r?\n$/.test(part) || !part.trim()) {
        out.push(part);
      } else {
        const m = part.match(/^(#{2,3}\s+|>\s+|-\s+|•\s+)(.*)$/);
        if (m) {
          const trInner = await browserDirectTranslateSingle(m[2]);
          out.push(m[1] + trInner);
        } else {
          out.push(await browserDirectTranslateSingle(part));
        }
      }
    }
    return out.join("");
  }

  async function translateArticleFields({ title, summary, content, author }) {
    const apiBase = await detectApiBase();
    if (apiBase !== null) {
      try {
        const resp = await fetchWithTimeout(`${apiBase}/api/translate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, summary, content, author })
        }, 9000);
        if (resp.ok) {
          const j = await resp.json();
          if (j && j.ok && j.translated && j.translated.titleEn) {
            return { ok: true, ...j.translated, via: "server-neural" };
          }
        }
      } catch (_) {}
    }

    const [titleEn, summaryEn, contentEn, authorEn] = await Promise.all([
      browserDirectTranslateSingle(title),
      browserDirectTranslateSingle(summary),
      translateContentPreservingMarkdown(content),
      browserDirectTranslateSingle(author || "Prime Nova Basın Ofisi")
    ]);

    return { ok: true, titleEn, summaryEn, contentEn, authorEn, via: "browser-neural" };
  }

  function computeTrFingerprint(n) {
    return sha256Hex(`${(n.title || "").trim()}|${(n.summary || "").trim()}|${(n.content || "").trim()}|${(n.author || "").trim()}`).slice(0, 16);
  }

  // =========================================================================
  // YÖNETİCİ KİMLİK DOĞRULAMA
  // =========================================================================
  async function getAuthState() {
    const apiBase = await detectApiBase();
    if (apiBase !== null) {
      try {
        const r = await fetchWithTimeout(`${apiBase}/api/auth`, { cache: "no-store" }, 1500);
        if (r.ok) {
          const j = await r.json();
          if (j && j.ok && j.auth) {
            try { localStorage.setItem(LS_AUTH_STORE_KEY, JSON.stringify(j.auth)); } catch (_) {}
            return j.auth;
          }
        }
      } catch (_) {}
    }

    let localAuth = null;
    try {
      const raw = localStorage.getItem(LS_AUTH_STORE_KEY);
      if (raw) localAuth = JSON.parse(raw);
    } catch (_) {}

    const fileAuth = window.NOVA_ADMIN_AUTH_STORE || DEFAULT_SEED_AUTH;
    if (localAuth && localAuth.updatedAt && (!fileAuth.updatedAt || localAuth.updatedAt >= fileAuth.updatedAt)) {
      return localAuth;
    }
    return fileAuth;
  }

  async function authenticate(username, plainPassword) {
    const state = await getAuthState();
    const uMatch = String(username || "").trim().toLowerCase() === String(state.username || "admin").trim().toLowerCase();
    const computedHash = sha256Hex(`${state.salt}:${plainPassword}`);
    if (!uMatch || computedHash !== state.passwordHash) {
      return { ok: false, error: "Kullanıcı adı veya şifre hatalı." };
    }
    if (state.mustChangePassword) {
      unlockedInMemory = false;
      return { ok: true, requiresPasswordSetup: true, username: state.username };
    }
    unlockedInMemory = true;
    return { ok: true, requiresPasswordSetup: false, username: state.username };
  }

  async function updateAdminCredentials(currentPlainPassword, newUsername, newPlainPassword) {
    const cleanUser = String(newUsername || "").trim();
    if (cleanUser.length < 3) return { ok: false, error: "Kullanıcı adı en az 3 karakter olmalıdır." };
    if (!newPlainPassword || newPlainPassword.length < 6) return { ok: false, error: "Yeni şifreniz en az 6 karakter olmalıdır." };
    if (newPlainPassword === "nova2026" || newPlainPassword === currentPlainPassword) {
      return { ok: false, error: "Güvenliğiniz için varsayılan veya mevcut şifreden farklı yeni bir şifre belirleyin." };
    }

    const state = await getAuthState();
    const currentHash = sha256Hex(`${state.salt}:${currentPlainPassword}`);
    if (currentHash !== state.passwordHash) {
      return { ok: false, error: "Mevcut şifreniz doğrulanamadı." };
    }

    const newSalt = "nova_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    const newPasswordHash = sha256Hex(`${newSalt}:${newPlainPassword}`);
    const nowIso = new Date().toISOString();

    const updatedAuth = {
      username: cleanUser,
      salt: newSalt,
      passwordHash: newPasswordHash,
      mustChangePassword: false,
      updatedAt: nowIso
    };

    let savedToServer = false;
    const apiBase = await detectApiBase();
    if (apiBase !== null) {
      try {
        const resp = await fetchWithTimeout(`${apiBase}/api/auth`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ currentPasswordHash: currentHash, newUsername: cleanUser, newSalt, newPasswordHash })
        }, 3000);
        if (resp.ok) {
          const j = await resp.json();
          savedToServer = Boolean(j && j.ok);
        }
      } catch (_) {}
    }

    try { localStorage.setItem(LS_AUTH_STORE_KEY, JSON.stringify(updatedAuth)); } catch (_) {}
    unlockedInMemory = true;
    return { ok: true, savedToServer, username: cleanUser };
  }

  function isAdminLoggedIn() { return unlockedInMemory === true; }
  function logoutAdmin() { unlockedInMemory = false; }

  // =========================================================================
  // HABER VERİ VE MEDYA İŞLEMLERİ
  // =========================================================================
  function getStaticSeedNews() {
    if (Array.isArray(window.NOVA_LIVE_NEWS) && window.NOVA_LIVE_NEWS.length) {
      return window.NOVA_LIVE_NEWS;
    }
    if (window.NOVA_DATA && Array.isArray(window.NOVA_DATA.news)) {
      return window.NOVA_DATA.news;
    }
    return [];
  }

  function readLocalCache() {
    try {
      const raw = localStorage.getItem(LS_NEWS_KEY);
      const metaRaw = localStorage.getItem(LS_META_KEY);
      if (!raw) return null;
      const items = JSON.parse(raw);
      const meta = metaRaw ? JSON.parse(metaRaw) : {};
      if (Array.isArray(items)) return { items, updatedAt: meta.updatedAt || "" };
    } catch (_) {}
    return null;
  }

  function writeLocalCache(items, updatedAt) {
    const ts = updatedAt || new Date().toISOString();
    try {
      localStorage.setItem(LS_NEWS_KEY, JSON.stringify(items));
      localStorage.setItem(LS_META_KEY, JSON.stringify({ updatedAt: ts }));
    } catch (_) {}
    return ts;
  }

  function formatTurkishDate(isoStr) {
    if (!isoStr) {
      return new Date().toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
    }
    const parts = isoStr.split("-");
    if (parts.length === 3) {
      const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      if (!isNaN(d.getTime())) {
        return d.toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
      }
    }
    return isoStr;
  }

  function normalizeItem(n, idx) {
    return {
      id: n.id || "n_" + Date.now() + "_" + idx,
      title: (n.title || "Başlıksız Haber").trim(),
      titleEn: (n.titleEn || "").trim(),
      category: n.category || "Kulüp Haberleri",
      branch: n.branch || "Kulüp",
      status: n.status === "draft" ? "draft" : "published",
      featuredInHero: Boolean(n.featuredInHero),
      pinnedAlert: Boolean(n.pinnedAlert),
      date: n.date || formatTurkishDate(n.isoDate),
      isoDate: n.isoDate || new Date().toISOString().slice(0, 10),
      author: n.author || "Prime Nova Basın Ofisi",
      authorEn: (n.authorEn || "").trim(),
      img: n.img || "assets/img/nova-logo.jpg",
      fallbackImg: n.fallbackImg || "assets/img/nova-logo.jpg",
      summary: (n.summary || "").trim(),
      summaryEn: (n.summaryEn || "").trim(),
      content: (n.content || "").trim(),
      contentEn: (n.contentEn || "").trim(),
      trHash: n.trHash || "",
      updatedAt: n.updatedAt || new Date().toISOString()
    };
  }

  // İngilizce çevirisi eksik kalmış bir kayıt varsa (örn. elle JSON eklendiyse) arka planda tamamla
  async function backfillMissingTranslationsIfNeeded(list) {
    let changed = false;
    for (const item of list) {
      if (!item.titleEn || !item.summaryEn || !item.contentEn) {
        try {
          const tr = await translateArticleFields(item);
          if (tr.ok && tr.titleEn) {
            item.titleEn = item.titleEn || tr.titleEn;
            item.summaryEn = item.summaryEn || tr.summaryEn;
            item.contentEn = item.contentEn || tr.contentEn;
            item.authorEn = item.authorEn || tr.authorEn;
            item.trHash = computeTrFingerprint(item);
            changed = true;
          }
        } catch (_) {}
      }
    }
    if (changed) {
      writeLocalCache(list, new Date().toISOString());
    }
    return list;
  }

  async function fetchNews(opts = {}) {
    const includeDrafts = Boolean(opts.includeDrafts);
    const apiBase = await detectApiBase();
    let list = null;

    if (apiBase !== null) {
      try {
        const resp = await fetchWithTimeout(`${apiBase}/api/news`, { cache: "no-store" }, 1800);
        if (resp.ok) {
          const json = await resp.json();
          if (json && Array.isArray(json.data)) {
            list = json.data.map(normalizeItem);
            writeLocalCache(list, new Date().toISOString());
          }
        }
      } catch (_) {}
    }

    if (!list) {
      const local = readLocalCache();
      const storeMetaTs = window.NOVA_LIVE_STORE_META && window.NOVA_LIVE_STORE_META.updatedAt ? window.NOVA_LIVE_STORE_META.updatedAt : "";
      if (local && (!storeMetaTs || local.updatedAt >= storeMetaTs)) {
        list = local.items.map(normalizeItem);
      } else {
        list = getStaticSeedNews().map(normalizeItem);
      }
    }

    // Eğer İngilizce dil modundaysak ve çevirisi eksik haber varsa anında çevir
    if (window.NOVA_I18N && window.NOVA_I18N.getLang() === "en") {
      await backfillMissingTranslationsIfNeeded(list);
    }

    if (window.NOVA_DATA) {
      window.NOVA_DATA.news = list.filter((x) => x.status === "published");
    }

    return includeDrafts ? list : list.filter((x) => x.status === "published");
  }

  async function saveAllNews(items) {
    const normalized = items.map(normalizeItem);
    const ts = writeLocalCache(normalized, new Date().toISOString());

    if (window.NOVA_DATA) {
      window.NOVA_DATA.news = normalized.filter((x) => x.status === "published");
    }

    let diskSaved = false;
    const apiBase = await detectApiBase();
    if (apiBase !== null) {
      try {
        const resp = await fetchWithTimeout(`${apiBase}/api/news`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: normalized })
        }, 4000);
        if (resp.ok) {
          const j = await resp.json();
          diskSaved = Boolean(j && j.ok);
          if (j && j.updatedAt) lastKnownDiskStamp = j.updatedAt;
        }
      } catch (_) {}
    }

    if (bc) bc.postMessage({ type: "NEWS_UPDATED", updatedAt: ts });
    window.dispatchEvent(new CustomEvent("nova:news-updated", { detail: { updatedAt: ts } }));

    return { ok: true, diskSaved, updatedAt: ts, items: normalized };
  }

  function compressImageToDataUrl(file, maxWidth = 1200, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => resolve(ev.target.result);
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function uploadMediaFile(file) {
    const dataUrl = await compressImageToDataUrl(file);
    const apiBase = await detectApiBase();
    if (apiBase !== null) {
      try {
        const resp = await fetchWithTimeout(`${apiBase}/api/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, base64: dataUrl })
        }, 6000);
        if (resp.ok) {
          const j = await resp.json();
          if (j && j.ok && j.url) return { ok: true, url: j.url, savedToDisk: true };
        }
      } catch (_) {}
    }
    return { ok: true, url: dataUrl, savedToDisk: false };
  }

  async function listAvailableMedia() {
    const apiBase = await detectApiBase();
    if (apiBase !== null) {
      try {
        const resp = await fetchWithTimeout(`${apiBase}/api/media`, {}, 1800);
        if (resp.ok) {
          const j = await resp.json();
          if (j && Array.isArray(j.data)) return j.data;
        }
      } catch (_) {}
    }
    const gal = Array.isArray(window.NOVA_GALLERY_FILES) ? window.NOVA_GALLERY_FILES : [];
    const mapped = gal.map((g) => ({ name: g.title || g.file, url: g.file, date: g.date || "" }));
    mapped.push({ name: "Prime Nova Arması", url: "assets/img/nova-logo.jpg", date: "Kulüp Logosu" });
    return mapped;
  }

  async function exportStoreJsToDisk(items) {
    const normalized = items.map(normalizeItem);
    const nowIso = new Date().toISOString();
    const jsText =
      `// Prime Nova CMS — Canlı Haber Deposu (Dışa Aktarıldı: ${nowIso})\n` +
      `window.NOVA_LIVE_STORE_META = { updatedAt: "${nowIso}" };\n` +
      `window.NOVA_LIVE_NEWS = ${JSON.stringify(normalized, null, 2)};\n`;

    if (window.showSaveFilePicker) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: "haberler-store.js",
          types: [{ description: "JavaScript Veri Dosyası", accept: { "application/javascript": [".js"] } }]
        });
        const writable = await handle.createWritable();
        await writable.write(jsText);
        await writable.close();
        return { ok: true, method: "picker" };
      } catch (err) {
        if (err && err.name === "AbortError") return { ok: false, aborted: true };
      }
    }

    const blob = new Blob([jsText], { type: "application/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "haberler-store.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return { ok: true, method: "download" };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineMarkdown(escaped) {
    return escaped
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|[^\s)]+\.html[^\s)]*)\)/g, '<a href="$2" class="text-nova-orange underline font-bold">$1</a>');
  }

  function formatRichContent(rawText) {
    const lines = String(rawText || "").split(/\r?\n/);
    const out = [];
    let inList = false;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) { out.push("</ul>"); inList = false; }
        continue;
      }
      if (line.startsWith("### ") || line.startsWith("## ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<h4 class="text-base sm:text-lg font-black text-nova-navy mt-4 mb-1.5">${formatInlineMarkdown(escapeHtml(line.replace(/^#{2,3}\s+/, "")))}</h4>`);
      } else if (line.startsWith("> ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<blockquote class="border-l-4 border-nova-orange bg-orange-50/70 px-4 py-2.5 rounded-r-xl italic text-nova-navy my-3">${formatInlineMarkdown(escapeHtml(line.slice(2)))}</blockquote>`);
      } else if (line.startsWith("- ") || line.startsWith("• ")) {
        if (!inList) { out.push('<ul class="list-disc pl-5 space-y-1 my-2 text-slate-700">'); inList = true; }
        out.push(`<li>${formatInlineMarkdown(escapeHtml(line.slice(2)))}</li>`);
      } else {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<p class="mb-3 leading-relaxed text-slate-700">${formatInlineMarkdown(escapeHtml(line))}</p>`);
      }
    }
    if (inList) out.push("</ul>");
    return out.join("");
  }

  function onLiveUpdate(cb) {
    if (bc) {
      bc.addEventListener("message", (ev) => {
        if (ev.data && ev.data.type === "NEWS_UPDATED") cb();
      });
    }
    window.addEventListener("storage", (ev) => {
      if (ev.key === LS_NEWS_KEY || ev.key === LS_META_KEY) cb();
    });
    window.addEventListener("nova:news-updated", () => cb());
    document.addEventListener("visibilitychange", async () => {
      if (document.visibilityState === "visible") {
        const base = await detectApiBase();
        if (base !== null) {
          try {
            const r = await fetchWithTimeout(`${base}/api/health`, {}, 900);
            if (r.ok) {
              const j = await r.json();
              if (j.updatedAt && j.updatedAt !== lastKnownDiskStamp) {
                lastKnownDiskStamp = j.updatedAt;
                cb();
              }
            }
          } catch (_) {}
        }
      }
    });
  }

  window.NOVA_CMS = {
    detectApiBase,
    fetchNews,
    saveAllNews,
    translateArticleFields,
    computeTrFingerprint,
    backfillMissingTranslationsIfNeeded,
    uploadMediaFile,
    listAvailableMedia,
    exportStoreJsToDisk,
    formatTurkishDate,
    formatRichContent,
    getAuthState,
    authenticate,
    updateAdminCredentials,
    isAdminLoggedIn,
    logoutAdmin,
    onLiveUpdate
  };
})();
