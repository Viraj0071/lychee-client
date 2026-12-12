const FALLBACK_GITHUB_OWNER = 'Viraj0071';
const FALLBACK_GITHUB_REPO = 'lychee-client';
const MOBILE_GITHUB_REPO = 'lychee-client-mobile';

function resolveDownloads() {
  const isLocal =
    location.protocol === 'file:' ||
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
        label: 'Windows Installer (115.1 MB)'
      },
      portable: {
        url: 'downloads/Lychee%20Client.exe',
        filename: 'Lychee Client.exe',
        label: 'Portable Build (107.1 MB)'
      },
      ...mobileDownloads
    };
  }

  const releaseBase = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/releases/latest/download`;
  return {
    setup: {
      url: `${releaseBase}/Lychee-Client-Setup.exe`,
      filename: 'Lychee-Client-Setup.exe',
      label: 'Windows Installer (115.1 MB)'
    },
    portable: {
      url: `${releaseBase}/Lychee-Client-Portable.exe`,
      filename: 'Lychee-Client-Portable.exe',
      label: 'Portable Build (107.1 MB)'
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

function copyText(text, label, triggerBtn) {
  if (!text) return;
  const onCopied = () => {
    showToast(`Copied ${label}`);
    if (triggerBtn) {
      const span = triggerBtn.querySelector('span');
      const useEl = triggerBtn.querySelector('use');
      if (span) {
        const prev = span.textContent;
        const prevIcon = useEl ? useEl.getAttribute('href') : null;
        span.textContent = 'Copied';
        if (useEl) useEl.setAttribute('href', '#ico-check');
        clearTimeout(triggerBtn._copyTimer);
        triggerBtn._copyTimer = setTimeout(() => {
          span.textContent = prev;
          if (useEl && prevIcon) useEl.setAttribute('href', prevIcon);
        }, 1600);
      }
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onCopied, () => {
      fallbackCopy(text);
      onCopied();
    });
  } else {
    fallbackCopy(text);
    onCopied();
  }
}

function fallbackCopy(text) {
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

function bindArrowKeyNavigation(items, onSelect) {
  items.forEach((item, index) => {
    item.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') {
        return;
      }
      e.preventDefault();
      const visible = items.filter((el) => !el.hidden);
      const pos = visible.indexOf(item);
      if (pos === -1 || !visible.length) return;
      const forward = e.key === 'ArrowRight' || e.key === 'ArrowDown';
      const next = visible[(pos + (forward ? 1 : -1) + visible.length) % visible.length];
      if (next) {
        next.focus();
        onSelect(next);
      }
    });
  });
}

function syncTabGlider(groupEl, activeTab) {
  if (!groupEl || !activeTab) return;
  const glider = groupEl.querySelector('.tab-glider');
  if (!glider) return;
  const isWrapped = groupEl.scrollHeight > activeTab.offsetHeight + 16;
  if (isWrapped) {
    groupEl.classList.remove('has-glider');
    return;
  }
  groupEl.classList.add('has-glider');
  glider.style.width = `${activeTab.offsetWidth}px`;
  glider.style.height = `${activeTab.offsetHeight}px`;
  glider.style.top = `${activeTab.offsetTop}px`;
  glider.style.transform = `translateX(${activeTab.offsetLeft}px)`;
}

function initTabPanels(tabSelector, panelPrefix, attrName) {
  const tabs = Array.from(document.querySelectorAll(tabSelector));
  if (!tabs.length) return () => {};
  const groupEl = tabs[0].closest('[data-glider-group]');

  const activate = (tab) => {
    const key = tab.getAttribute(attrName);
    tabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle('active', isSelected);
      t.setAttribute('aria-selected', String(isSelected));
    });

    tabs.forEach((t) => {
      const panelId = `${panelPrefix}${t.getAttribute(attrName)}`;
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const show = t.getAttribute(attrName) === key;
      panel.hidden = !show;
      panel.classList.toggle('active', show);
    });

    syncTabGlider(groupEl, tab);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab));
  });
  bindArrowKeyNavigation(tabs, activate);

  const activeInitial = tabs.find((t) => t.classList.contains('active')) || tabs[0];
  requestAnimationFrame(() => syncTabGlider(groupEl, activeInitial));
  window.addEventListener('resize', () => {
    const current = tabs.find((t) => t.classList.contains('active')) || tabs[0];
    syncTabGlider(groupEl, current);
  });

  return (targetKey) => {
    const found = tabs.find((t) => t.getAttribute(attrName) === targetKey);
    if (found) activate(found);
  };
}

function initLauncherShowcase() {
  initTabPanels('.window-tab', 'panel-', 'data-stage-panel');

  const profileBtns = Array.from(document.querySelectorAll('.stage-profile-item'));
  const artEl = document.getElementById('stageArtwork');
  const nameEl = document.getElementById('stageProfileName');
  const subEl = document.getElementById('stageProfileSub');
  const runtimeEl = document.getElementById('stageRuntimeChip');
  const folderEl = document.getElementById('stageProfileFolder');

  if (profileBtns.length && artEl && nameEl && subEl && runtimeEl && folderEl) {
    const selectProfile = (btn) => {
      profileBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      nameEl.textContent = btn.dataset.name || '';
      subEl.textContent = btn.dataset.sub || '';
      runtimeEl.textContent = `${btn.dataset.jvm || ''} • ${btn.dataset.loader || ''}`;
      folderEl.textContent = btn.dataset.folder || '';
      if (btn.dataset.img) artEl.src = btn.dataset.img;
      if (btn.dataset.alt) artEl.alt = btn.dataset.alt;
    };

    profileBtns.forEach((btn) => btn.addEventListener('click', () => selectProfile(btn)));
    bindArrowKeyNavigation(profileBtns, selectProfile);
  }

  const modRows = Array.from(document.querySelectorAll('.mod-row'));
  const modName = document.getElementById('modInspectorName');
  const modRole = document.getElementById('modInspectorRole');
  const modDesc = document.getElementById('modInspectorDesc');

  if (modRows.length && modName && modRole && modDesc) {
    const selectMod = (row) => {
      modRows.forEach((r) => {
        const active = r === row;
        r.classList.toggle('active', active);
        r.setAttribute('aria-selected', String(active));
      });
      modName.textContent = row.dataset.modName || '';
      modRole.textContent = row.dataset.modRole || '';
      modDesc.textContent = row.dataset.modDesc || '';
    };

    modRows.forEach((row) => row.addEventListener('click', () => selectMod(row)));
    bindArrowKeyNavigation(modRows, selectMod);
  }

  const armButtons = document.querySelectorAll('[data-skin-arm]');
  const armPreview = document.getElementById('skinArmPreview');
  armButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      armButtons.forEach((b) => b.classList.toggle('active', b === btn));
      if (armPreview) armPreview.textContent = btn.getAttribute('data-skin-arm') || '';
    });
  });

  const srcButtons = document.querySelectorAll('[data-skin-source]');
  const srcPreview = document.getElementById('skinSourcePreview');
  srcButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      srcButtons.forEach((b) => b.classList.toggle('active', b === btn));
      if (srcPreview) srcPreview.textContent = btn.getAttribute('data-skin-source') || '';
    });
  });
}

function initDownloadHub() {
  const selectPlatform = initTabPanels('.platform-pill', 'platform-', 'data-platform');
  document.querySelectorAll('[data-select-platform]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-select-platform');
      if (target) selectPlatform(target);
    });
  });
}

function initVersionExplorer() {
  const filters = Array.from(document.querySelectorAll('.filter-pill'));
  const rows = Array.from(document.querySelectorAll('.version-row'));
  const emptyState = document.getElementById('versionEmptyState');
  const resetBtn = document.getElementById('resetVersionFilterBtn');

  const viArt = document.getElementById('viArtwork');
  const viJava = document.getElementById('viJava');
  const viTag = document.getElementById('viTag');
  const viLoader = document.getElementById('viLoader');
  const viTitle = document.getElementById('viTitle');
  const viNote = document.getElementById('viNote');
  const viFolder = document.getElementById('viFolder');

  if (!filters.length || !rows.length) return;

  const selectRow = (row) => {
    rows.forEach((r) => {
      const active = r === row;
      r.classList.toggle('active', active);
      r.setAttribute('aria-selected', String(active));
    });
    if (viArt && row.dataset.img) {
      viArt.src = row.dataset.img;
      viArt.alt = row.dataset.alt || '';
    }
    if (viJava) viJava.textContent = row.dataset.java || '';
    if (viTag) viTag.textContent = row.dataset.tag || '';
    if (viLoader) viLoader.textContent = row.dataset.loader || '';
    if (viTitle) viTitle.textContent = row.dataset.title || '';
    if (viNote) viNote.textContent = row.dataset.note || '';
    if (viFolder) viFolder.textContent = `%APPDATA%\\.lycheeclient\\${(row.dataset.folder || '').replace('/', '\\')}`;
  };

  rows.forEach((row) => row.addEventListener('click', () => selectRow(row)));
  bindArrowKeyNavigation(rows, selectRow);

  const applyFilter = (target) => {
    filters.forEach((f) => {
      const active = f.getAttribute('data-filter') === target;
      f.classList.toggle('active', active);
      f.setAttribute('aria-selected', String(active));
    });

    let firstVisible = null;
    let activeStillVisible = false;
    rows.forEach((row) => {
      const match = target === 'all' || row.getAttribute('data-group') === target;
      row.hidden = !match;
      if (match && !firstVisible) firstVisible = row;
      if (match && row.classList.contains('active')) activeStillVisible = true;
    });

    if (emptyState) emptyState.hidden = Boolean(firstVisible);
    if (firstVisible && !activeStillVisible) {
      selectRow(firstVisible);
    }
  };

  filters.forEach((pill) => {
    pill.addEventListener('click', () => applyFilter(pill.getAttribute('data-filter') || 'all'));
  });
  bindArrowKeyNavigation(filters, (pill) => applyFilter(pill.getAttribute('data-filter') || 'all'));

  if (resetBtn) {
    resetBtn.addEventListener('click', () => applyFilter('all'));
  }
}

function initModalAndDrawer() {
  const modal = document.getElementById('reqsModal');
  const closeModalBtn = document.getElementById('closeReqsBtn');
  const openTriggers = [
    document.getElementById('openReqsHeroBtn'),
    ...document.querySelectorAll('[data-open-reqs]')
  ].filter(Boolean);
  let lastTrigger = null;

  const openModal = (trigger) => {
    if (!modal) return;
    lastTrigger = trigger;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeModalBtn) closeModalBtn.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  openTriggers.forEach((btn) => btn.addEventListener('click', () => openModal(btn)));
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const menuToggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeDrawer = (restoreFocus) => {
    if (!drawer || !menuToggle || drawer.hidden) return;
    drawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menuToggle.focus();
  };

  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });
  }

  const mobileCopyBtn = document.getElementById('mobileCopyIpBtn');
  if (mobileCopyBtn) {
    mobileCopyBtn.addEventListener('click', () => {
      copyText('play.lycheemc.fun', 'play.lycheemc.fun');
      closeDrawer(false);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeDrawer(true);
    }
  });
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.getAttribute('data-copy'), btn.getAttribute('data-copy-label') || 'text', btn);
    });
  });

  const navCopy = document.getElementById('navCopyIpBtn');
  if (navCopy) {
    navCopy.addEventListener('click', () => copyText('play.lycheemc.fun', 'play.lycheemc.fun'));
  }
}

async function fetchLycheeMcStatus() {
  const navPill = document.getElementById('navCopyIpBtn');
  const navLabel = document.getElementById('navServerStatus');
  const statusBox = document.getElementById('partnerStatusBox');
  const statusDot = document.getElementById('partnerStatusDot');
  const statusLine = document.getElementById('partnerStatusLine');
  const retryBtn = document.getElementById('retryStatusBtn');

  if (statusBox) statusBox.dataset.state = 'loading';
  if (statusDot) statusDot.className = 'status-dot';
  if (statusLine) statusLine.textContent = 'Checking play.lycheemc.fun status...';
  if (retryBtn) retryBtn.hidden = true;

  try {
    const res = await fetch('https://api.mcstatus.io/v2/status/java/play.lycheemc.fun');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();

    if (data && data.online) {
      const count = data.players ? data.players.online : 0;
      const max = data.players ? data.players.max : 2026;
      if (navPill) navPill.classList.add('is-online');
      if (navLabel) navLabel.textContent = `LycheeMC • ${count} online`;
      if (statusBox) statusBox.dataset.state = 'online';
      if (statusDot) statusDot.className = 'status-dot status-dot--ok';
      if (statusLine) statusLine.textContent = `Online now: ${count} / ${max} players • Java 1.21+`;
    } else {
      if (navPill) navPill.classList.remove('is-online');
      if (navLabel) navLabel.textContent = 'play.lycheemc.fun';
      if (statusBox) statusBox.dataset.state = 'offline';
      if (statusDot) statusDot.className = 'status-dot';
      if (statusLine) statusLine.textContent = 'Server currently offline or restarting • Pinned in Multiplayer';
      if (retryBtn) retryBtn.hidden = false;
    }
  } catch (_) {
    if (navPill) navPill.classList.remove('is-online');
    if (navLabel) navLabel.textContent = 'play.lycheemc.fun';
    if (statusBox) statusBox.dataset.state = 'error';
    if (statusDot) statusDot.className = 'status-dot status-dot--err';
    if (statusLine) statusLine.textContent = 'Status check failed • Pinned in Multiplayer (play.lycheemc.fun)';
    if (retryBtn) retryBtn.hidden = false;
  }
}

function initPolishInteractions() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    document.querySelectorAll('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', `${x.toFixed(1)}%`);
        el.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });

    const revealTargets = document.querySelectorAll('.section, .launcher-window');
    if ('IntersectionObserver' in window && revealTargets.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealTargets.forEach((target) => {
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) return;
        target.classList.add('reveal-ready');
        io.observe(target);
      });
    }
  }

  const navLinks = Array.from(document.querySelectorAll('.header-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => ({
      link,
      section: document.querySelector(link.getAttribute('href'))
    }))
    .filter((pair) => pair.section);

  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observedSections.forEach(({ link, section }) => {
            if (section === entry.target) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach(({ section }) => spy.observe(section));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initDownloadLinks();
  initLauncherShowcase();
  initDownloadHub();
  initVersionExplorer();
  initModalAndDrawer();
  initCopyButtons();
  initPolishInteractions();
  fetchLycheeMcStatus();

  const retryBtn = document.getElementById('retryStatusBtn');
  if (retryBtn) {
    retryBtn.addEventListener('click', fetchLycheeMcStatus);
  }
});
