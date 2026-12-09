import { CapacitorUpdater } from '@capgo/capacitor-updater';

const RELEASES_API = 'https://api.github.com/repos/divyanshdubey2027-pixel/Vidyasetu-android-/releases/latest';

async function applyLatestWebBundle() {
  try {
    if (!window.Capacitor?.isNativePlatform?.()) return;

    const ready = await CapacitorUpdater.notifyAppReady();
    console.info('[VidyaSetu OTA] App ready:', ready);

    const response = await fetch(RELEASES_API, {
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) throw new Error('Release check failed: HTTP ' + response.status);

    const release = await response.json();
    const asset = (release.assets || []).find(item => item.name === 'vidyasetu-web.zip');
    if (!asset || !release.tag_name) return;

    const current = await CapacitorUpdater.current();
    const activeVersion = current?.bundle?.version || 'builtin';
    if (activeVersion === release.tag_name) {
      console.info('[VidyaSetu OTA] Already current:', activeVersion);
      return;
    }

    console.info('[VidyaSetu OTA] Downloading:', release.tag_name);
    const bundle = await CapacitorUpdater.download({
      version: release.tag_name,
      url: asset.browser_download_url
    });

    if (!bundle?.id) throw new Error('Updater did not return a bundle ID');

    console.info('[VidyaSetu OTA] Applying bundle:', release.tag_name);
    await CapacitorUpdater.set({ id: bundle.id });
  } catch (error) {
    // Keep the existing working portal available if an update cannot be applied.
    console.warn('[VidyaSetu OTA] Update skipped:', error);
  }
}

void applyLatestWebBundle();
