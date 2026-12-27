// Modified by LBC (2026) from Nanobrowser, Apache-2.0
// LBC Ultra sets no uninstall page (the upstream Nanobrowser feedback form is not used); an empty URL clears any
// page an earlier build set.
export const UNINSTALL_FORM = '';

/** Sets the page at worker start. */
export function setUninstallPage(): void {
  void chrome.runtime.setUninstallURL(UNINSTALL_FORM).catch(error => console.error('[uninstall] page not set', error));
}
