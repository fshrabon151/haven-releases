(function () {
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Custom No-Download Hero Video Player
  const videoFrame = document.getElementById('videoFrame');
  const promoVideo = document.getElementById('promoVideo');
  const videoShield = document.getElementById('videoShield');
  const videoPlayOverlay = document.getElementById('videoPlayOverlay');
  const overlayPlayIcon = document.getElementById('overlayPlayIcon');
  const overlayReplayIcon = document.getElementById('overlayReplayIcon');
  const overlayLabel = document.getElementById('overlayLabel');
  const heroWatchBtn = document.getElementById('heroWatchBtn');
  const videoHud = document.getElementById('videoHud');
  const hudPlayPauseBtn = document.getElementById('hudPlayPauseBtn');
  const hudPlaySvg = document.getElementById('hudPlaySvg');
  const hudPauseSvg = document.getElementById('hudPauseSvg');
  const hudMuteBtn = document.getElementById('hudMuteBtn');
  const hudVolOnSvg = document.getElementById('hudVolOnSvg');
  const hudVolOffSvg = document.getElementById('hudVolOffSvg');
  const hudReplayBtn = document.getElementById('hudReplayBtn');
  const videoProgressFill = document.getElementById('videoProgressFill');

  if (promoVideo && videoFrame) {
    videoFrame.addEventListener('contextmenu', (e) => e.preventDefault());
    promoVideo.addEventListener('contextmenu', (e) => e.preventDefault());

    const syncUiState = () => {
      const isPaused = promoVideo.paused;
      const isEnded = promoVideo.ended;

      videoFrame.classList.toggle('is-paused', isPaused && promoVideo.currentTime > 0 && !isEnded);

      if (hudPlaySvg && hudPauseSvg) {
        hudPlaySvg.classList.toggle('hidden', !isPaused);
        hudPauseSvg.classList.toggle('hidden', isPaused);
      }

      if (videoPlayOverlay) {
        if (isEnded) {
          videoPlayOverlay.classList.remove('hidden');
          if (overlayPlayIcon) overlayPlayIcon.classList.add('hidden');
          if (overlayReplayIcon) overlayReplayIcon.classList.remove('hidden');
          if (overlayLabel) overlayLabel.textContent = 'Watch Again';
        } else if (isPaused) {
          videoPlayOverlay.classList.remove('hidden');
          if (overlayPlayIcon) overlayPlayIcon.classList.remove('hidden');
          if (overlayReplayIcon) overlayReplayIcon.classList.add('hidden');
          if (overlayLabel) {
            overlayLabel.textContent = promoVideo.currentTime > 0 ? 'Resume Walkthrough' : 'Watch 35s Walkthrough';
          }
        } else {
          videoPlayOverlay.classList.add('hidden');
        }
      }

      if (videoHud) {
        videoHud.classList.toggle('hidden', promoVideo.currentTime === 0 && isPaused);
      }
    };

    const togglePlay = () => {
      if (promoVideo.ended) {
        promoVideo.currentTime = 0;
        promoVideo.play().catch(() => {});
        return;
      }
      if (promoVideo.paused) {
        promoVideo.play().catch(() => {});
      } else {
        promoVideo.pause();
      }
    };

    const replayFromStart = () => {
      promoVideo.currentTime = 0;
      promoVideo.play().catch(() => {});
    };

    if (videoPlayOverlay) videoPlayOverlay.addEventListener('click', togglePlay);
    if (videoShield) videoShield.addEventListener('click', togglePlay);

    if (hudPlayPauseBtn) {
      hudPlayPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    if (hudMuteBtn && hudVolOnSvg && hudVolOffSvg) {
      hudMuteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        promoVideo.muted = !promoVideo.muted;
        hudVolOnSvg.classList.toggle('hidden', promoVideo.muted);
        hudVolOffSvg.classList.toggle('hidden', !promoVideo.muted);
      });
    }

    if (hudReplayBtn) {
      hudReplayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        replayFromStart();
      });
    }

    if (heroWatchBtn) {
      heroWatchBtn.addEventListener('click', () => {
        videoFrame.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (promoVideo.ended) promoVideo.currentTime = 0;
        promoVideo.play().catch(() => {});
      });
    }

    promoVideo.addEventListener('play', syncUiState);
    promoVideo.addEventListener('pause', syncUiState);
    promoVideo.addEventListener('ended', syncUiState);
    promoVideo.addEventListener('timeupdate', () => {
      if (videoProgressFill && promoVideo.duration > 0) {
        const pct = Math.min(100, (promoVideo.currentTime / promoVideo.duration) * 100);
        videoProgressFill.style.width = `${pct}%`;
      }
    });
  }

  // Dynamic Always-Up-To-Date Download Resolver (Public haven-releases repo)
  const heroDownloadBtn = document.getElementById('heroDownloadBtn');
  const heroVersionTag = document.getElementById('heroVersionTag');
  const downloadInstallerBtn = document.getElementById('downloadInstallerBtn');
  const installerBtnText = document.getElementById('installerBtnText');
  const downloadPortableBtn = document.getElementById('downloadPortableBtn');
  const portableBtnText = document.getElementById('portableBtnText');
  const latestReleaseMeta = document.getElementById('latestReleaseMeta');
  const footerVersionTag = document.getElementById('footerVersionTag');

  function formatMb(bytes) {
    if (!bytes || typeof bytes !== 'number') return '';
    return `${Math.round(bytes / (1024 * 1024))} MB`;
  }

  function applyLatestRelease(info) {
    if (!info || !info.version) return;
    const tag = info.version.startsWith('v') ? info.version : `v${info.version}`;

    if (heroVersionTag) heroVersionTag.textContent = tag;
    if (footerVersionTag) footerVersionTag.textContent = `Version ${tag.replace(/^v/, '')}`;

    if (info.installerUrl) {
      if (heroDownloadBtn) {
        heroDownloadBtn.href = info.installerUrl;
        if (info.installerName) heroDownloadBtn.setAttribute('download', info.installerName);
      }
      if (downloadInstallerBtn) {
        downloadInstallerBtn.href = info.installerUrl;
        downloadInstallerBtn.removeAttribute('target');
        if (info.installerName) downloadInstallerBtn.setAttribute('download', info.installerName);
      }
    }

    if (installerBtnText) {
      installerBtnText.textContent = `Download Installer (${tag})`;
    }

    if (info.portableUrl && downloadPortableBtn) {
      downloadPortableBtn.href = info.portableUrl;
      downloadPortableBtn.removeAttribute('target');
      if (info.portableName) downloadPortableBtn.setAttribute('download', info.portableName);
    }

    if (portableBtnText) {
      portableBtnText.textContent = `Portable ZIP (${tag})`;
    }

    if (latestReleaseMeta) {
      const sizeStr = formatMb(info.installerSize);
      latestReleaseMeta.textContent = sizeStr
        ? `Latest Release: ${tag} (${sizeStr} Setup) • Auto-Updates Enabled`
        : `Latest Release: ${tag} • Auto-Updates Enabled`;
    }
  }

  async function resolveLatestRelease() {
    // 1. Check live public GitHub Releases API for always up-to-date binary links
    try {
      const res = await fetch('https://api.github.com/repos/fshrabon151/haven-releases/releases/latest', {
        cache: 'no-store',
      });
      if (res.ok) {
        const release = await res.json();
        if (release && Array.isArray(release.assets) && release.tag_name) {
          const exeAsset = release.assets.find((a) => /\.exe$/i.test(a.name));
          const zipAsset = release.assets.find((a) => /\.zip$/i.test(a.name));
          applyLatestRelease({
            version: release.tag_name,
            installerUrl: exeAsset ? exeAsset.browser_download_url : null,
            installerName: exeAsset ? exeAsset.name : null,
            installerSize: exeAsset ? exeAsset.size : null,
            portableUrl: zipAsset ? zipAsset.browser_download_url : null,
            portableName: zipAsset ? zipAsset.name : null,
          });
          return;
        }
      }
    } catch {
      // Fallback to local latest-release.json synced by CI
    }

    try {
      const manifestRes = await fetch(`./latest-release.json?t=${Date.now()}`);
      if (manifestRes.ok) {
        const data = await manifestRes.json();
        applyLatestRelease(data);
      }
    } catch {
      // Keep clean default releases/latest fallback links
    }
  }

  resolveLatestRelease();
})();
