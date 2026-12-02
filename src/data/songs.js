((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  /**
   * Songs grouped by account ID so adding/reordering tracks never breaks another account.
   */
  const SONGS_BY_ACCOUNT = {
    achuongdepzai: [
      {
        name: "RAINING IN ＯＳＡＫＡ (Lofi HipHop)",
        singer: "Sleep & Rain mix",
        path: "./assets/music/raining_lofi.mp3",
        image: "./assets/images/raining_lofi.jpg",
      },
      {
        name: "Sprited Away",
        singer: "Itsumo Nandodemo",
        path: "./assets/music/Always with me _ Relaxing Music _ 30 Mins (online-audio-converter.com).mp3",
        image: "./assets/images/sprited_away.png",
      },
      {
        name: "Blue",
        singer: "Young Kai",
        path: "./assets/music/Blue.mp3",
        image: "./assets/images/Blue.jpg",
      },
      {
        name: "Phonecert",
        singer: "10cm",
        path: "./assets/music/phonecert.mp3",
        image: "./assets/images/phonecert.jpg",
      },
      {
        name: "Aya Nakamura - Copines (Lyrics)",
        singer: "10cm",
        path: "./assets/music/Aya Nakamura - Copines (Lyrics) (online-audio-converter.com).mp3",
        image: "./assets/images/copines.jpg",
      },
      {
        name: "Xứng đôi cưới thôi",
        singer: "Nguyên",
        path: "./assets/music/xungdoicuoithoi.mp3",
        image: "./assets/images/xungdoicuoithoi.jpg",
      },
      {
        name: "Đừng Làm Trái Tim Anh Dau ",
        singer: "Sơn Tùng M-TP",
        path: "./assets/music/DungLamTraiTimAnhDau.mp3",
        image: "./assets/images/DungLamTraiTimAnhDau.jpg",
      },
      {
        name: "id thang máy (feat. 267)",
        singer: "W/N",
        path: "./assets/music/idThangMay.mp3",
        image: "./assets/images/idThangMay.jpg",
      },
      {
        name: "3 1 0 7 - 2 (Lofi Ver.)",
        singer: "Orinn",
        path: "./assets/music/3107.mp3",
        image: "./assets/images/3107.jpg",
      },
      {
        name: "Drawer",
        singer: "10CM",
        path: "./assets/music/Drawer.mp3",
        image: "./assets/images/Drawer.jpg",
      },
      {
        name: "Đường Tôi Chở Em Về - Lofi",
        singer: "1 9 6 7",
        path: "./assets/music/DuongToiChoEmVe.mp3",
        image: "./assets/images/DuongToiChoEmVe.jpg",
      },
      {
        name: "Gió x Đom Đóm (Remix)",
        singer: "Cukak, Jank",
        path: "./assets/music/GioDomDom.mp3",
        image: "./assets/images/GioDomDom.jpg",
      },
      {
        name: "Gió (Lofi)",
        singer: "1 9 6 7,Jank",
        path: "./assets/music/GioLoFi.mp3",
        image: "./assets/images/GioLoFi.jpg",
      },
      {
        name: "Hạ Còn Vương NắngNắng",
        singer: "DatKaa",
        path: "./assets/music/HaConVuongNang.mp3",
        image: "./assets/images/HaConVuongNang.jpg",
      },
      {
        name: "Hẹn Ngày Mai Yêu",
        singer: "Long Cao",
        path: "./assets/music/HenNgayMaiYeu.mp3",
        image: "./assets/images/HenNgayMaiYeu.jpg",
      },
      {
        name: "Kẻ Theo Đuổi Ánh Sáng (Lofi)",
        singer: "Orinn",
        path: "./assets/music/KeTheoDuoiAS.mp3",
        image: "./assets/images/KeTheoDuoiAS.jpg",
      },
      {
        name: "Tình cờ yêu em",
        singer: "Kuu Đức Nam, Linh Thộn",
        path: "./assets/music/TinhCoYeuEm.mp3",
        image: "./assets/images/tinhCoYeuEm.jpg",
      },
      {
        name: "Yên Bình Có Quá Đắt Không",
        singer: "Khiem",
        path: "./assets/music/YenBinhCoQDK.mp3",
        image: "./assets/images/YenBinhCoQDK.jpg",
      },
      {
        name: "2AM",
        singer: "...",
        path: "./assets/music/2AM.mp3",
        image: "./assets/images/2AM.jpg",
      },
      {
        name: "CUPID",
        singer: "FIFTY FIFTY",
        path: "./assets/music/Cupid.mp3",
        image: "./assets/images/Cupid.jpg",
      },
      {
        name: "Hymn For The Weekend",
        singer: "Coldplay",
        path: "./assets/music/HuynForTheWeekend.mp3",
        image: "./assets/images/HuynForTheWeekend.jpg",
      },
      {
        name: "Nắng Có Mang Em Về",
        singer: "Shartnuss",
        path: "./assets/music/NangCoMangEmVe.mp3",
        image: "./assets/images/NangCoMangEmVe.jpg",
      },
      {
        name: "Faded",
        singer: "Alan Walker",
        path: "./assets/music/faded.mp3",
        image: "./assets/images/faded.jpg",
      },
    ],
    diemhiencute: [
      {
        name: "Chờ anh chút thôi ...",
        singer: "CONGB",
        path: "./assets/music/choanhchuththoi.mp3",
        image: "./assets/images/dh.jpg",
      },
      {
        name: "Secret",
        singer: "Quang Hùng MasterD, CODYNAMVO, CONGB và Wren Evans",
        path: "./assets/music/Secret.mp3",
        image: "./assets/images/secret.jpg",
      },
      {
        name: "Làm Sao Để Em Tựa Vào",
        singer: "Sino ft. Khang Thanh",
        path: "./assets/music/LamSaoDeEmTuaVao.mp3",
        image: "./assets/images/lam_sao_de_em_tua_vao.jpg",
      },
      {
        name: "Vượt Ngưỡng Tình Yêu",
        singer: "đồng",
        path: "./assets/music/VuotNguongTY.mp3",
        image: "./assets/images/VuotNguongTY.jpg",
      },
      {
        name: "Tập Yêu Đi (Jacketkat x LUNY Remix)",
        singer: "Anh Rồng",
        path: "./assets/music/TapIuDI.mp3",
        image: "./assets/images/TapIuDi.jpg",
      },
      {
        name: "Đi Chơi",
        singer: "Dlow",
        path: "./assets/music/Đi Chơi.mp3",
        image: "./assets/images/dichoi.jpg",
      },
      {
        name: "In Love (ft. JustaTee)",
        singer: "Low G",
        path: "./assets/music/InLove.mp3",
        image: "./assets/images/InLove.jpg",
      },
    ],
  };

  function getSongsForAccount(accountId) {
    const songs = SONGS_BY_ACCOUNT[accountId] || SONGS_BY_ACCOUNT[App.data.DEFAULT_ACCOUNT_ID] || [];
    return songs.slice();
  }

  App.data = App.data || {};
  App.data.SONGS_BY_ACCOUNT = SONGS_BY_ACCOUNT;
  App.data.getSongsForAccount = getSongsForAccount;
})(window);

