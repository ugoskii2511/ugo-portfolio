/// Opening WhatsApp after a form's fetch resolves is treated as an unprompted
/// popup and blocked by most mobile browsers (iOS Safari in particular).
/// Call this synchronously inside the submit handler, while the browser still
/// counts it as a user gesture: it opens a blank tab straight away, then
/// `go(url)` points that tab at WhatsApp once the server has answered.
/// If the tab could not be opened, `go` falls back to navigating this tab.
export function prepareWhatsAppWindow() {
  let popup: Window | null = null;
  try {
    popup = window.open("", "_blank");
    if (popup) popup.opener = null;
  } catch {
    popup = null;
  }

  return {
    go(url: string) {
      if (!url) {
        popup?.close();
        return;
      }
      if (popup && !popup.closed) popup.location.href = url;
      else window.location.href = url;
    },
    cancel() {
      popup?.close();
    },
  };
}
