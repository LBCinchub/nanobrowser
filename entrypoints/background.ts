import { defineBackground } from 'wxt/utils/define-background';
// Listener registration must stay synchronous at service worker start.
// WXT strips side-effect imports when it evaluates entrypoint options at build time, so main() stays empty.
import '@src/extension/index';
// Developer checks/scenarios/test-panel wiring ship ONLY in autorun builds
// (WXT_AUTORUN_URL set). The store/product build must not contain them.
if (import.meta.env.WXT_AUTORUN_URL) {
  void import('@src/background/index');
}

export default defineBackground({ main() {} });
