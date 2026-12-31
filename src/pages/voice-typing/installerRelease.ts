const RELEASES_URL = "https://github.com/ImpTrax/VoiceTyping-Releases/releases/latest";
const INSTALLER_NAME = "ImpTraxVoiceTyping-x64.exe";

/** Human-facing download CTA: the GitHub release page that lists the EXE asset. */
export const INSTALLER_PAGE_URL = RELEASES_URL;
/** Direct asset URL used for structured data / API consumers. */
export const INSTALLER_DOWNLOAD_URL = `${RELEASES_URL}/download/${INSTALLER_NAME}`;

export async function fetchInstallerRelease() {
  const response = await fetch("https://api.github.com/repos/ImpTrax/VoiceTyping-Releases/releases/latest", {
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Could not load the latest Voice Typing release");

  const release = await response.json();
  const installer = release.assets?.find((asset: { name: string }) => asset.name === INSTALLER_NAME);
  const version = release.tag_name?.match(/^v?(\d+(?:\.\d+){1,3})$/i)?.[1];
  if (!installer || !version) return null;

  const size = Number.isSafeInteger(installer.size) && installer.size > 0
    ? `${(installer.size / 1_000_000).toFixed(1)} MB`
    : null;
  const sha256 = installer.digest?.match(/^sha256:([a-f0-9]{64})$/i)?.[1];
  return { version, size, sha256 };
}
