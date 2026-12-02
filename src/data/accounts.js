((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  const DEFAULT_ACCOUNT_ID = "achuongdepzai";

  /**
   * Account catalog. Add new accounts here with their avatar and metadata.
   */
  const ACCOUNTS = {
    achuongdepzai: {
      id: "achuongdepzai",
      name: "achuongdepzai",
      avatar: "./assets/images/admin.jpg",
    },
    diemhiencute: {
      id: "diemhiencute",
      name: "diemhiencute",
      avatar: "./assets/images/diemhien.jpg",
    },
  };

  function getAccount(accountId) {
    return ACCOUNTS[accountId] || null;
  }

  function getDefaultAccount() {
    return ACCOUNTS[DEFAULT_ACCOUNT_ID];
  }

  function isValidAccount(accountId) {
    return Boolean(getAccount(accountId));
  }

  App.data = App.data || {};
  App.data.DEFAULT_ACCOUNT_ID = DEFAULT_ACCOUNT_ID;
  App.data.ACCOUNTS = ACCOUNTS;
  App.data.getAccount = getAccount;
  App.data.getDefaultAccount = getDefaultAccount;
  App.data.isValidAccount = isValidAccount;
})(window);

