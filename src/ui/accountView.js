((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  function createAccountView(elements, { onSwitchAccount, onLayoutChange }) {
    function render(account) {
      const hasAccount = Boolean(account);
      elements.accountAvatarImage.src = hasAccount
        ? account.avatar
        : "./assets/images/admin.jpg";
      elements.accountAvatarImage.alt = hasAccount
        ? `Ảnh đại diện ${account.name}`
        : "Ảnh đại diện tài khoản";
      elements.accountStatus.textContent = hasAccount
        ? account.name
        : "Chưa đăng nhập";
      elements.accountPanel.classList.toggle("logged-in", hasAccount);
      elements.accountLoginButton.querySelector("span").textContent = hasAccount
        ? "Đổi tài khoản"
        : "Đăng nhập";
    }

    function bindEvents() {
      elements.accountLoginButton.onclick = () => {
        elements.accountForm.hidden = !elements.accountForm.hidden;
        onLayoutChange();
        if (!elements.accountForm.hidden) {
          elements.accountMessage.textContent = "";
          elements.accountPasswordInput.value = "";
          elements.accountPasswordInput.focus();
        }
      };

      elements.accountForm.onsubmit = (event) => {
        event.preventDefault();
        const accountId = elements.accountPasswordInput.value
          .trim()
          .toLowerCase();
        const switched = onSwitchAccount(accountId);
        if (!switched) {
          elements.accountMessage.textContent = "Mật mã không đúng. Hãy thử lại.";
          elements.accountPasswordInput.focus();
          return;
        }
        elements.accountForm.hidden = true;
        onLayoutChange();
      };
    }

    return {
      render,
      bindEvents,
    };
  }

  App.ui = App.ui || {};
  App.ui.createAccountView = createAccountView;
})(window);

