// Set your GitHub owner/repo below if using a custom domain (on *.github.io it auto-detects owner & repo)
const FALLBACK_GITHUB_OWNER = 'Viraj0071';
const FALLBACK_GITHUB_REPO = 'lychee-client';
const MOBILE_GITHUB_REPO = 'lychee-client-mobile';

function resolveDownloads() {
  const isLocal = location.protocol === 'file:' ||
    location.hostname === '127.0.0.1' ||
    location.hostname === 'localhost';

  let owner = FALLBACK_GITHUB_OWNER;
  let repo = FALLBACK_GITHUB_REPO;
  if (location.hostname.endsWith('.github.io')) {
    owner = location.hostname.replace(/\.github\.io$/, '');
    const firstSeg = location.pathname.split('/').filter(Boolean)[0];
    if (firstSeg) repo = firstSeg;
  }

  const mobileReleaseBase = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(MOBILE_GITHUB_REPO)}/releases/latest/download`;
  const mobileDownloads = {
    android: {
      url: `${mobileReleaseBase}/Lychee-Client-Mobile.apk`,
      filename: 'Lychee-Client-Mobile.apk',
      label: 'Android APK (Full Runtime)'
    },
    androidNoRuntime: {
      url: `${mobileReleaseBase}/Lychee-Client-Mobile-NoRuntime.apk`,
      filename: 'Lychee-Client-Mobile-NoRuntime.apk',
      label: 'Android APK (No Runtime)'
    }
  };

  if (isLocal) {
    return {
      setup: {
        url: 'downloads/Lychee%20Client%20Setup.exe',
        filename: 'Lychee Client Setup.exe',
        label: 'Windows Installer (114.3 MB)'
      },
      portable: {
        url: 'downloads/Lychee%20Client.exe',
        filename: 'Lychee Client.exe',
        label: 'Portable Build (106.4 MB)'
      },
      ...mobileDownloads
    };
  }

  const releaseBase = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/releases/latest/download`;
  return {
    setup: {
      url: `${releaseBase}/Lychee-Client-Setup.exe`,
      filename: 'Lychee-Client-Setup.exe',
      label: 'Windows Installer (114.3 MB)'
    },
    portable: {
      url: `${releaseBase}/Lychee-Client-Portable.exe`,
      filename: 'Lychee-Client-Portable.exe',
      label: 'Portable Build (106.4 MB)'
    },
    ...mobileDownloads
  };
}

const DOWNLOAD_CONFIG = resolveDownloads();

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2800);
}

function copyText(text, label) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(`Copied ${label}`),
      () => fallbackCopy(text, label)
    );
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand('copy');
  } catch (_) {}
  document.body.removeChild(area);
  showToast(`Copied ${label}`);
}

function initDownloadLinks() {
  document.querySelectorAll('[data-download-type]').forEach((link) => {
    const type = link.getAttribute('data-download-type');
    const cfg = DOWNLOAD_CONFIG[type];
    if (!cfg) return;
    link.setAttribute('href', cfg.url);
    link.setAttribute('download', cfg.filename);
    link.addEventListener('click', () => {
      showToast(`Starting download: ${cfg.filename}`);
    });
  });
}

function initStagePreview() {
  const tabs = document.querySelectorAll('.stage-tab');
  const nameEl = document.getElementById('stageProfileName');
  const subEl = document.getElementById('stageProfileSub');
  const jvmEl = document.getElementById('stageRuntimeTag');
  const imgEl = document.getElementById('stageArtwork');
  if (!tabs.length || !nameEl || !subEl || !jvmEl || !imgEl) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      nameEl.textContent = tab.getAttribute('data-name') || '';
      subEl.textContent = tab.getAttribute('data-sub') || '';
      jvmEl.textContent = tab.getAttribute('data-jvm') || '';
      imgEl.src = tab.getAttribute('data-img') || imgEl.src;
    });
  });
}

function initVersionFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.version-card');
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.getAttribute('data-filter');
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      cards.forEach((card) => {
        const grp = card.getAttribute('data-group');
        const show = target === 'all' || grp === target;
        card.hidden = !show;
      });
    });
  });
}

function initInteractiveControls() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.getAttribute('data-copy'), btn.getAttribute('data-copy-label') || 'text');
    });
  });

  const navCopyIp = document.getElementById('navCopyIpBtn');
  if (navCopyIp) {
    navCopyIp.addEventListener('click', () => copyText('play.lycheemc.fun', 'play.lycheemc.fun'));
  }

  const toggleVerifyBtn = document.getElementById('toggleVerifyBtn');
  const drawer = document.getElementById('heroVerifyDrawer');
  if (toggleVerifyBtn && drawer) {
    toggleVerifyBtn.addEventListener('click', () => {
      const isHidden = drawer.hasAttribute('hidden');
      if (isHidden) {
        drawer.removeAttribute('hidden');
        toggleVerifyBtn.setAttribute('aria-expanded', 'true');
      } else {
        drawer.setAttribute('hidden', '');
        toggleVerifyBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const copyVerifyCmd = document.getElementById('copyVerifyCmdBtn');
  if (copyVerifyCmd) {
    copyVerifyCmd.addEventListener('click', () => {
      copyText('Get-FileHash ".\\Lychee Client Setup.exe" -Algorithm SHA256', 'PowerShell verification command');
    });
  }

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

async function fetchLycheeMcStatus() {
  const navEl = document.getElementById('navServerStatus');
  const lineEl = document.getElementById('partnerStatusLine');
  try {
    const res = await fetch('https://api.mcstatus.io/v2/status/java/play.lycheemc.fun');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (data && data.online) {
      const count = data.players ? data.players.online : 0;
      const max = data.players ? data.players.max : 2026;
      if (navEl) navEl.textContent = `LycheeMC • ${count} online`;
      if (lineEl) lineEl.textContent = `Online now: ${count} / ${max} players • Java 1.21+`;
    } else {
      if (navEl) navEl.textContent = 'play.lycheemc.fun';
      if (lineEl) lineEl.textContent = 'Official Network • Pinned in Multiplayer';
    }
  } catch (_) {
    if (navEl) navEl.textContent = 'play.lycheemc.fun';
    if (lineEl) lineEl.textContent = 'Official Network • Pinned in Multiplayer';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initDownloadLinks();
  initStagePreview();
  initVersionFilters();
  initInteractiveControls();
  fetchLycheeMcStatus();
});
