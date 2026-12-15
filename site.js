(() => {
  const releaseStatus = document.getElementById('release-status');
  const installStatus = document.getElementById('install-release-status');
  const downloads = [...document.querySelectorAll('[data-download]')];
  const checksums = [...document.querySelectorAll('[data-checksum]'), document.getElementById('checksum')].filter(Boolean);

  async function loadRelease() {
    try {
      const response = await fetch(new URL('latest-android.txt', document.baseURI), { cache: 'no-store' });
      if (!response.ok) throw new Error('Version feed unavailable');
      const match = /^android-([1-9][0-9]{0,9})$/.exec((await response.text()).trim());
      if (!match || Number(match[1]) > 2100000000) throw new Error('Invalid version');

      const version = match[1];
      const apk = `https://github.com/jebnazar/jebnazar.github.io/releases/download/android-${version}/JebNazar.apk`;
      downloads.forEach(link => { link.href = apk; });
      checksums.forEach(link => { link.href = `${apk}.sha256`; });
      releaseStatus.textContent = `Latest signed build ${version} · Android 8.0+`;
      installStatus.textContent = `Latest signed build ${version} · Android 8.0+`;
    } catch (_) {
      releaseStatus.textContent = 'Open Releases to choose the latest APK · Android 8.0+';
      installStatus.textContent = 'Open Releases to choose the latest signed APK · Android 8.0+';
    }
  }

  loadRelease();
})();
