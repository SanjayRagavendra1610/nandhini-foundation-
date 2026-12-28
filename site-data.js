/**
 * Nandhini Foundation — Shared Site Content & Client-Side Admin Store
 *
 * - Ships with default site data (including the 7 real Nandhini Foundation photos).
 * - Persists admin edits in IndexedDB (large capacity for uploaded images) with
 *   localStorage fallback and BroadcastChannel live tab sync.
 * - Export a fresh copy of this file from admin.html -> Settings -> Download site-data.js
 *   to publish changes permanently to static hosting (GitHub Pages / Netlify / Vercel).
 */
(function (global) {
  'use strict';

  const DEFAULT_SITE_DATA = {
    version: 1,
    brand: {
      name: 'Nandhini',
      accent: 'foundation',
      logo: './assets/nandhini-foundation-logo.jpeg',
      footerTagline: 'Blood, food, and medical support—powered by people like you.'
    },
    heroSettings: {
      autoplayMs: 3000,
      pauseOnHover: true
    },
    heroSlides: [
      {
        id: 'hero-01',
        src: './assets/hero/hero-01.jpg',
        alt: 'Nandhini Medical Centre community team gathered for Independence Day celebration',
        category: 'Community',
        orientation: 'landscape',
        position: 'center 30%',
        enabled: true
      },
      {
        id: 'hero-02',
        src: './assets/hero/hero-02.jpg',
        alt: 'Voluntary blood donors supported by nurses and youth volunteers at a Nandhini Foundation blood camp',
        category: 'Blood Donation',
        orientation: 'landscape',
        position: 'center 40%',
        enabled: true
      },
      {
        id: 'hero-03',
        src: './assets/hero/hero-03.jpg',
        alt: 'Blood bank blood donation camp (Irathadhana Mugam) organized by Nandhini Foundation',
        category: 'Blood Donation',
        orientation: 'landscape',
        position: 'center 42%',
        enabled: true
      },
      {
        id: 'hero-04',
        src: './assets/hero/hero-04.jpg',
        alt: 'Food packets and clothing distribution outreach to senior citizens and local families',
        category: 'Food & Welfare',
        orientation: 'portrait',
        position: 'center 35%',
        enabled: true
      },
      {
        id: 'hero-05',
        src: './assets/hero/hero-05.jpg',
        alt: 'National flag hoisting and community address outside Nandhini Medical Centre',
        category: 'Community Events',
        orientation: 'landscape',
        position: 'center 35%',
        enabled: true
      },
      {
        id: 'hero-06',
        src: './assets/hero/hero-06.jpg',
        alt: 'Nandhini Foundation organizers and supporters encouraging a blood donor during the camp',
        category: 'Blood Donation',
        orientation: 'portrait',
        position: 'center 25%',
        enabled: true
      },
      {
        id: 'hero-07',
        src: './assets/hero/hero-07.jpg',
        alt: 'Evening spiritual bhajan and devotional community gathering hosted by Nandhini Foundation',
        category: 'Spiritual Events',
        orientation: 'landscape',
        position: 'center 42%',
        enabled: true
      }
    ],
    mission: {
      headingPrefix: 'Together for ',
      headingHighlight: 'Health',
      headingSuffix: ' & Hope',
      subtitle: 'Community-powered medical help: blood donations, free food, emergency aid, and healthcare access for all.',
      primaryCtaText: 'Become a Donor',
      primaryCtaHref: '#donate',
      secondaryCtaText: 'Upcoming Drives',
      secondaryCtaHref: '#events'
    },
    stats: [
      { id: 'stat-meals', target: 52000, label: 'Meals Served' },
      { id: 'stat-blood', target: 8700, label: 'Blood Units Collected' },
      { id: 'stat-camps', target: 240, label: 'Medical Camps' },
      { id: 'stat-years', target: 15, label: 'Years of Service' }
    ],
    about: {
      image: './assets/hero/hero-01.jpg',
      imageAlt: 'Nandhini Medical Centre team and community members gathered together',
      heading: 'About Nandhini foundation',
      paragraph1: 'We are a community-first NGO delivering life-saving support through blood donation drives, free medical camps, and community kitchens. Our mission is simple: ensure dignity, nutrition, and healthcare access for everyone.',
      paragraph2: 'With thousands of volunteers and partners, we organize events that bring doctors, donors, and neighbors together—because health is a human right.'
    },
    events: [
      {
        id: 'evt-1',
        title: 'Voluntary Blood Donation Camp',
        schedule: 'Saturday, Nandhini Medical Centre • 9:00 AM – 4:00 PM',
        image: './assets/hero/hero-02.jpg',
        alt: 'Donors and medical volunteers at Nandhini Foundation blood donation drive'
      },
      {
        id: 'evt-2',
        title: 'Blood Bank Outreach Drive',
        schedule: 'Sunday, Community Hall • 10:00 AM – 3:00 PM',
        image: './assets/hero/hero-03.jpg',
        alt: 'Blood bank donation camp beds and volunteers'
      },
      {
        id: 'evt-3',
        title: 'Food & Essential Aid Distribution',
        schedule: 'Weekly, Neighborhood Outreach • 12:00 PM – 2:30 PM',
        image: './assets/hero/hero-04.jpg',
        alt: 'Volunteers handing meals and clothes to elders in the community'
      },
      {
        id: 'evt-4',
        title: 'Community Spiritual & Welfare Meet',
        schedule: 'Monthly Evening Gathering • 6:30 PM – 8:30 PM',
        image: './assets/hero/hero-07.jpg',
        alt: 'Evening devotional bhajan and community gathering'
      }
    ],
    gallery: [
      {
        id: 'gal-1',
        src: './assets/hero/hero-01.jpg',
        alt: 'Nandhini Medical Centre community celebration',
        caption: 'Nandhini Medical Centre Gathering'
      },
      {
        id: 'gal-2',
        src: './assets/hero/hero-02.jpg',
        alt: 'Blood donation camp with volunteers and medical staff',
        caption: 'Voluntary Blood Donation Drive'
      },
      {
        id: 'gal-3',
        src: './assets/hero/hero-03.jpg',
        alt: 'Blood bank camp donors reclining safely',
        caption: 'Blood Bank Camp'
      },
      {
        id: 'gal-4',
        src: './assets/hero/hero-04.jpg',
        alt: 'Community food and clothing distribution collage',
        caption: 'Food & Clothing Outreach'
      },
      {
        id: 'gal-5',
        src: './assets/hero/hero-05.jpg',
        alt: 'Flag hoisting ceremony at Nandhini Medical Centre',
        caption: 'National Day Flag Hoisting'
      },
      {
        id: 'gal-6',
        src: './assets/hero/hero-06.jpg',
        alt: 'Trust members and volunteers supporting a blood donor',
        caption: 'Trust Members at Blood Camp'
      },
      {
        id: 'gal-7',
        src: './assets/hero/hero-07.jpg',
        alt: 'Evening bhajan and spiritual gathering',
        caption: 'Spiritual Community Evening'
      }
    ],
    contact: {
      address: '124 Bridge Street, Hopeville, HV 10101',
      phone: '(555) 123-4567',
      email: 'hello@nandhinifoundation.org'
    }
  };

  const DB_NAME = 'NandhiniFoundationCMS';
  const DB_VERSION = 1;
  const STORE_KV = 'kv';
  const SITE_KEY = 'site_data';
  const SUBMISSIONS_KEY = 'submissions';
  const AUTH_KEY = 'admin_pass_hash';
  const LS_PREFIX = 'nandhini_cms_';
  const SYNC_CHANNEL = 'nandhini-site-sync';
  const DEFAULT_PASSCODE = 'nandhini@2026';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeWithDefaults(saved) {
    const base = clone(DEFAULT_SITE_DATA);
    if (!saved || typeof saved !== 'object') return base;
    return {
      version: saved.version || base.version,
      brand: Object.assign({}, base.brand, saved.brand || {}),
      heroSettings: Object.assign({}, base.heroSettings, saved.heroSettings || {}),
      heroSlides: Array.isArray(saved.heroSlides) && saved.heroSlides.length > 0 ? saved.heroSlides : base.heroSlides,
      mission: Object.assign({}, base.mission, saved.mission || {}),
      stats: Array.isArray(saved.stats) && saved.stats.length > 0 ? saved.stats : base.stats,
      about: Object.assign({}, base.about, saved.about || {}),
      events: Array.isArray(saved.events) ? saved.events : base.events,
      gallery: Array.isArray(saved.gallery) ? saved.gallery : base.gallery,
      contact: Object.assign({}, base.contact, saved.contact || {})
    };
  }

  let dbPromise = null;
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      if (typeof indexedDB === 'undefined') {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_KV)) {
            db.createObjectStore(STORE_KV);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (err) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function kvGet(key) {
    const db = await openDB();
    if (db) {
      try {
        const val = await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_KV, 'readonly');
          const req = tx.objectStore(STORE_KV).get(key);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
        if (val !== undefined) return val;
      } catch (e) { /* fallback below */ }
    }
    try {
      const raw = localStorage.getItem(LS_PREFIX + key);
      return raw ? JSON.parse(raw) : undefined;
    } catch (e) {
      return undefined;
    }
  }

  async function kvSet(key, value) {
    const db = await openDB();
    let storedInDb = false;
    if (db) {
      try {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_KV, 'readwrite');
          tx.objectStore(STORE_KV).put(value, key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        storedInDb = true;
      } catch (e) { /* try localStorage fallback */ }
    }
    try {
      const serialized = JSON.stringify(value);
      if (!storedInDb || serialized.length < 1800000) {
        localStorage.setItem(LS_PREFIX + key, serialized);
      } else {
        localStorage.removeItem(LS_PREFIX + key);
      }
    } catch (e) {
      if (!storedInDb) throw new Error('Storage quota exceeded. Try removing large unused images.');
    }
  }

  async function kvDelete(key) {
    const db = await openDB();
    if (db) {
      try {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE_KV, 'readwrite');
          tx.objectStore(STORE_KV).delete(key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (e) { /* ignore */ }
    }
    try { localStorage.removeItem(LS_PREFIX + key); } catch (e) { /* ignore */ }
  }

  function notifySync(type) {
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel(SYNC_CHANNEL);
        ch.postMessage({ type, ts: Date.now() });
        ch.close();
      }
    } catch (e) { /* ignore */ }
    try {
      localStorage.setItem(LS_PREFIX + 'sync_ping', JSON.stringify({ type, ts: Date.now() }));
    } catch (e) { /* ignore */ }
  }

  function onSync(callback) {
    let ch = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        ch = new BroadcastChannel(SYNC_CHANNEL);
        ch.onmessage = (ev) => callback(ev.data);
      }
    } catch (e) { /* ignore */ }
    const storageHandler = (ev) => {
      if (ev.key === LS_PREFIX + 'sync_ping' && ev.newValue) {
        try { callback(JSON.parse(ev.newValue)); } catch (e) { /* ignore */ }
      }
    };
    window.addEventListener('storage', storageHandler);
    return () => {
      if (ch) ch.close();
      window.removeEventListener('storage', storageHandler);
    };
  }

  async function hashPasscode(pass) {
    const salted = 'nf_admin_v1::' + String(pass || '');
    if (global.crypto && global.crypto.subtle) {
      const buf = new TextEncoder().encode(salted);
      const digest = await global.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Lightweight deterministic fallback when crypto.subtle is unavailable on non-HTTPS origins
    let h = 2166136261;
    for (let i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fnv_' + (h >>> 0).toString(16);
  }

  async function getStoredPassHash() {
    const stored = await kvGet(AUTH_KEY);
    if (stored) return { hash: stored, isDefault: false };
    return { hash: await hashPasscode(DEFAULT_PASSCODE), isDefault: true };
  }

  async function verifyPasscode(input) {
    const { hash } = await getStoredPassHash();
    const candidate = await hashPasscode(input);
    return candidate === hash;
  }

  async function changePasscode(currentPass, newPass) {
    const valid = await verifyPasscode(currentPass);
    if (!valid) throw new Error('Current passcode is incorrect.');
    if (!newPass || String(newPass).trim().length < 6) {
      throw new Error('New passcode must be at least 6 characters.');
    }
    const nextHash = await hashPasscode(newPass.trim());
    await kvSet(AUTH_KEY, nextHash);
    return true;
  }

  async function isUsingDefaultPasscode() {
    const { isDefault } = await getStoredPassHash();
    return isDefault;
  }

  async function loadSiteData() {
    const saved = await kvGet(SITE_KEY);
    return mergeWithDefaults(saved);
  }

  async function saveSiteData(data) {
    const normalized = mergeWithDefaults(data);
    await kvSet(SITE_KEY, normalized);
    notifySync('site_data_updated');
    return normalized;
  }

  async function resetSiteData() {
    await kvDelete(SITE_KEY);
    notifySync('site_data_updated');
    return clone(DEFAULT_SITE_DATA);
  }

  async function loadSubmissions() {
    const list = await kvGet(SUBMISSIONS_KEY);
    return Array.isArray(list) ? list : [];
  }

  async function addSubmission(entry) {
    const list = await loadSubmissions();
    const record = Object.assign(
      {
        id: 'sub-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        createdAt: new Date().toISOString(),
        status: 'new'
      },
      entry
    );
    list.unshift(record);
    await kvSet(SUBMISSIONS_KEY, list);
    notifySync('submissions_updated');
    return record;
  }

  async function updateSubmissionStatus(id, status) {
    const list = await loadSubmissions();
    const next = list.map((item) => (item.id === id ? Object.assign({}, item, { status }) : item));
    await kvSet(SUBMISSIONS_KEY, next);
    notifySync('submissions_updated');
    return next;
  }

  async function deleteSubmission(id) {
    const list = await loadSubmissions();
    const next = list.filter((item) => item.id !== id);
    await kvSet(SUBMISSIONS_KEY, next);
    notifySync('submissions_updated');
    return next;
  }

  function compressImageFile(file, maxEdge, quality) {
    const limit = maxEdge || 1920;
    const q = quality || 0.84;
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('Please choose a valid image file (JPG, PNG, or WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected image file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Could not decode the selected image.'));
        img.onload = () => {
          const origW = img.naturalWidth || img.width;
          const origH = img.naturalHeight || img.height;
          const orientation = origH > origW * 1.05 ? 'portrait' : 'landscape';
          let targetW = origW;
          let targetH = origH;
          if (Math.max(origW, origH) > limit) {
            const ratio = limit / Math.max(origW, origH);
            targetW = Math.round(origW * ratio);
            targetH = Math.round(origH * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, targetW, targetH);
          const dataUrl = canvas.toDataURL('image/jpeg', q);
          resolve({
            src: dataUrl,
            width: targetW,
            height: targetH,
            orientation
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function buildPublishScript(data) {
    const normalized = mergeWithDefaults(data);
    // Replace DEFAULT_SITE_DATA block inside the current file's template cleanly
    const jsonBlock = JSON.stringify(normalized, null, 2);
    return (
      '/* Generated by Nandhini Foundation Admin Panel on ' + new Date().toISOString() + ' */\n' +
      '(function (global) {\n' +
      '  "use strict";\n' +
      '  global.__NANDHINI_PUBLISHED_DATA__ = ' + jsonBlock + ';\n' +
      '})(window);\n'
    );
  }

  // If a published override file was loaded alongside site-data.js, merge it as baseline
  const effectiveDefaults = global.__NANDHINI_PUBLISHED_DATA__
    ? mergeWithDefaults(global.__NANDHINI_PUBLISHED_DATA__)
    : DEFAULT_SITE_DATA;

  global.NANDHINI_DEFAULTS = effectiveDefaults;
  global.NandhiniStore = {
    DEFAULT_PASSCODE,
    clone,
    mergeWithDefaults,
    loadSiteData: async () => {
      const saved = await kvGet(SITE_KEY);
      if (!saved) return clone(effectiveDefaults);
      return mergeWithDefaults(saved);
    },
    saveSiteData,
    resetSiteData,
    loadSubmissions,
    addSubmission,
    updateSubmissionStatus,
    deleteSubmission,
    verifyPasscode,
    changePasscode,
    isUsingDefaultPasscode,
    compressImageFile,
    buildPublishScript,
    onSync
  };
})(window);
