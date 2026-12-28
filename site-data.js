/**
 * Nandhini Foundation — Supabase Cloud + Fallback Data Store
 *
 * - Connected to isolated nandhini_* tables and nandhini-media Storage bucket on Supabase.
 * - Uses ONLY the public publishable key (never any secret/service_role key).
 * - Public visitors read nandhini_site_content and insert into nandhini_submissions.
 * - Authenticated users listed in nandhini_admins can edit site content, upload images
 *   to nandhini-media, and manage submissions under strict Postgres RLS.
 */
(function (global) {
  'use strict';

  const SUPABASE_URL = 'https://snwtnslrcikasepartpg.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable__UOy51LBLDzdTvS5Jb0hpg_NyL0sMaL';
  const STORAGE_BUCKET = 'nandhini-media';
  const ADMIN_LOGIN_ID = 'nandhini foundation';
  const ADMIN_LOGIN_MAP = {
    'nandhini foundation': 'sanjayraga1610vino+nandhini@gmail.com',
    'nandhinifoundation': 'sanjayraga1610vino+nandhini@gmail.com',
    'nandhini-foundation': 'sanjayraga1610vino+nandhini@gmail.com',
    'nandhini_foundation': 'sanjayraga1610vino+nandhini@gmail.com'
  };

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

  const CACHE_KEY = 'nandhini_site_cache_v2';
  const SYNC_CHANNEL = 'nandhini-site-sync';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  const effectiveDefaults = global.__NANDHINI_PUBLISHED_DATA__
    ? mergeWithDefaults(global.__NANDHINI_PUBLISHED_DATA__)
    : DEFAULT_SITE_DATA;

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

  // Lazy singleton Supabase client
  let sbClient = null;
  function getClient() {
    if (sbClient) return sbClient;
    if (global.supabase && typeof global.supabase.createClient === 'function') {
      sbClient = global.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          storageKey: 'nandhini-foundation-auth-v1',
          persistSession: true,
          autoRefreshToken: true
        }
      });
    }
    return sbClient;
  }

  function readLocalCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? mergeWithDefaults(JSON.parse(raw)) : null;
    } catch (e) {
      return null;
    }
  }

  function writeLocalCache(data) {
    try {
      const raw = JSON.stringify(data);
      if (raw.length < 1500000) {
        localStorage.setItem(CACHE_KEY, raw);
      }
    } catch (e) { /* ignore quota */ }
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
      localStorage.setItem('nandhini_sync_ping', JSON.stringify({ type, ts: Date.now() }));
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
      if (ev.key === 'nandhini_sync_ping' && ev.newValue) {
        try { callback(JSON.parse(ev.newValue)); } catch (e) { /* ignore */ }
      }
    };
    window.addEventListener('storage', storageHandler);
    return () => {
      if (ch) ch.close();
      window.removeEventListener('storage', storageHandler);
    };
  }

  function resolveAdminEmail(loginInput) {
    const raw = String(loginInput || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!raw) return '';
    if (ADMIN_LOGIN_MAP[raw]) return ADMIN_LOGIN_MAP[raw];
    if (raw.includes('@')) return raw;
    return '';
  }

  async function verifyAdminRow(client, user) {
    if (!client || !user) return null;
    const { data, error } = await client
      .from('nandhini_admins')
      .select('user_id, login_id, display_name')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error || !data) return null;
    return {
      user,
      loginId: data.login_id,
      displayName: data.display_name
    };
  }

  async function getAdminSession() {
    const client = getClient();
    if (!client) return null;
    const { data, error } = await client.auth.getSession();
    if (error || !data || !data.session || !data.session.user) return null;
    const verified = await verifyAdminRow(client, data.session.user);
    if (!verified) {
      await client.auth.signOut();
      return null;
    }
    return verified;
  }

  async function signInAdmin(loginId, password) {
    const client = getClient();
    if (!client) throw new Error('Supabase client failed to load. Please check your internet connection.');
    const email = resolveAdminEmail(loginId);
    if (!email) {
      throw new Error('Unknown Admin Login ID. Use "nandhini foundation".');
    }
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password: String(password || '')
    });
    if (error) {
      throw new Error('Invalid Admin Login ID or password.');
    }
    const verified = await verifyAdminRow(client, data.user);
    if (!verified) {
      await client.auth.signOut();
      throw new Error('This account does not have Nandhini Foundation admin access.');
    }
    return verified;
  }

  async function signOutAdmin() {
    const client = getClient();
    if (client) await client.auth.signOut();
  }

  async function changeAdminPassword(currentPassword, newPassword) {
    const client = getClient();
    if (!client) throw new Error('Supabase client unavailable.');
    if (!newPassword || String(newPassword).trim().length < 6) {
      throw new Error('New password must be at least 6 characters.');
    }
    const session = await getAdminSession();
    if (!session || !session.user || !session.user.email) {
      throw new Error('Please sign in again before changing your password.');
    }
    // Re-verify current password before updating
    const { error: checkErr } = await client.auth.signInWithPassword({
      email: session.user.email,
      password: String(currentPassword || '')
    });
    if (checkErr) throw new Error('Current password is incorrect.');

    const { error: updErr } = await client.auth.updateUser({
      password: String(newPassword).trim()
    });
    if (updErr) throw new Error(updErr.message || 'Failed to update password.');
    return true;
  }

  async function loadSiteData() {
    const client = getClient();
    if (client) {
      try {
        const { data, error } = await client
          .from('nandhini_site_content')
          .select('data, updated_at')
          .eq('id', 'main')
          .maybeSingle();
        if (!error && data && data.data) {
          const merged = mergeWithDefaults(data.data);
          writeLocalCache(merged);
          return merged;
        }
      } catch (e) {
        // Fallback smoothly to cache/defaults when offline
      }
    }
    return readLocalCache() || clone(effectiveDefaults);
  }

  async function saveSiteData(data) {
    const client = getClient();
    if (!client) throw new Error('Supabase client unavailable.');
    const session = await getAdminSession();
    if (!session) throw new Error('Your admin session expired. Please sign in again.');

    const normalized = mergeWithDefaults(data);
    const { error } = await client
      .from('nandhini_site_content')
      .upsert(
        {
          id: 'main',
          data: normalized,
          updated_at: new Date().toISOString(),
          updated_by: session.user.id
        },
        { onConflict: 'id' }
      );
    if (error) throw new Error(error.message || 'Could not save site data to Supabase.');
    writeLocalCache(normalized);
    notifySync('site_data_updated');
    return normalized;
  }

  async function resetSiteData() {
    const defaults = clone(DEFAULT_SITE_DATA);
    return await saveSiteData(defaults);
  }

  function mapSubmissionRow(row) {
    return {
      id: row.id,
      type: row.type,
      status: row.status,
      name: row.name || '',
      email: row.email || '',
      phone: row.phone || '',
      interest: row.interest || '',
      amount: row.amount || '',
      frequency: row.frequency || '',
      dedication: row.dedication || '',
      message: row.message || '',
      createdAt: row.created_at
    };
  }

  async function loadSubmissions() {
    const client = getClient();
    if (!client) return [];
    const { data, error } = await client
      .from('nandhini_submissions')
      .select('id, type, status, name, email, phone, interest, amount, frequency, dedication, message, created_at')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message || 'Failed to load submissions.');
    return (data || []).map(mapSubmissionRow);
  }

  async function addSubmission(entry) {
    const client = getClient();
    if (!client) throw new Error('Could not connect to database.');
    const payload = {
      type: entry.type,
      status: 'new',
      name: entry.name || null,
      email: entry.email || null,
      phone: entry.phone || null,
      interest: entry.interest || null,
      amount: entry.amount || null,
      frequency: entry.frequency || null,
      dedication: entry.dedication || null,
      message: entry.message || null
    };
    const { error } = await client.from('nandhini_submissions').insert(payload);
    if (error) throw new Error(error.message || 'Could not submit your request.');
    notifySync('submissions_updated');
    return payload;
  }

  async function updateSubmissionStatus(id, status) {
    const client = getClient();
    if (!client) throw new Error('Supabase client unavailable.');
    const { error } = await client
      .from('nandhini_submissions')
      .update({ status })
      .eq('id', id);
    if (error) throw new Error(error.message || 'Could not update status.');
    notifySync('submissions_updated');
    return await loadSubmissions();
  }

  async function deleteSubmission(id) {
    const client = getClient();
    if (!client) throw new Error('Supabase client unavailable.');
    const { error } = await client
      .from('nandhini_submissions')
      .delete()
      .eq('id', id);
    if (error) throw new Error(error.message || 'Could not delete submission.');
    notifySync('submissions_updated');
    return await loadSubmissions();
  }

  function optimizeImageToBlob(file, maxEdge, quality) {
    const limit = maxEdge || 1920;
    const q = quality || 0.85;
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
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Could not compress image.'));
                return;
              }
              resolve({ blob, width: targetW, height: targetH, orientation });
            },
            'image/jpeg',
            q
          );
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function uploadMediaFile(file, folder) {
    const client = getClient();
    if (!client) throw new Error('Supabase client unavailable.');
    const session = await getAdminSession();
    if (!session) throw new Error('Please sign in to upload photos.');

    const safeFolder = String(folder || 'uploads').replace(/[^a-z0-9_-]/gi, '');
    const optimized = await optimizeImageToBlob(file, 1920, 0.85);
    const filename = safeFolder + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';

    const { error } = await client.storage
      .from(STORAGE_BUCKET)
      .upload(filename, optimized.blob, {
        contentType: 'image/jpeg',
        cacheControl: '31536000',
        upsert: true
      });
    if (error) throw new Error(error.message || 'Image upload failed.');

    const { data: pub } = client.storage.from(STORAGE_BUCKET).getPublicUrl(filename);
    return {
      src: pub.publicUrl,
      width: optimized.width,
      height: optimized.height,
      orientation: optimized.orientation
    };
  }

  function buildPublishScript(data) {
    const normalized = mergeWithDefaults(data);
    return (
      '/* Exported snapshot from Nandhini Foundation Admin Panel on ' + new Date().toISOString() + ' */\n' +
      '(function (global) {\n' +
      '  "use strict";\n' +
      '  global.__NANDHINI_PUBLISHED_DATA__ = ' + JSON.stringify(normalized, null, 2) + ';\n' +
      '})(window);\n'
    );
  }

  global.NANDHINI_DEFAULTS = effectiveDefaults;
  global.NandhiniStore = {
    SUPABASE_URL,
    STORAGE_BUCKET,
    ADMIN_LOGIN_ID,
    clone,
    mergeWithDefaults,
    getAdminSession,
    signInAdmin,
    signOutAdmin,
    changeAdminPassword,
    loadSiteData,
    saveSiteData,
    resetSiteData,
    loadSubmissions,
    addSubmission,
    updateSubmissionStatus,
    deleteSubmission,
    uploadMediaFile,
    buildPublishScript,
    onSync
  };
})(window);
