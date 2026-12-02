((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  const $ = document.querySelector.bind(document);

  const elements = {
    player: $(".player"),
    dashboard: $(".dashboard"),
    heading: $("header h2"),
    cd: $(".cd"),
    cdThumb: $(".cd-thumb"),
    audio: $("#audio"),
    playBtn: $(".btn-toggle-play"),
    progress: $("#progress"),
    nextBtn: $(".btn-next"),
    prevBtn: $(".btn-prev"),
    randomBtn: $(".btn-random"),
    repeatBtn: $(".btn-repeat"),
    playlist: $(".playlist"),
    accountPanel: $(".account-panel"),
    accountAvatarImage: $(".account-avatar-image"),
    accountStatus: $(".account-status"),
    accountLoginButton: $(".account-login-button"),
    accountForm: $(".account-form"),
    accountPasswordInput: $("#account-password"),
    accountMessage: $(".account-message"),
  };

  function syncDashboardHeight() {
    if (!elements.dashboard) return;
    document.documentElement.style.setProperty(
      "--dashboard-height",
      `${elements.dashboard.offsetHeight + 12}px`,
    );
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  App.dom = {
    $,
    elements,
    syncDashboardHeight,
    escapeHtml,
  };
})(window);

