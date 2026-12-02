((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  function createApp() {
    const { elements, syncDashboardHeight, escapeHtml } = App.dom;
    const { DEFAULT_ACCOUNT_ID, getAccount, isValidAccount, getSongsForAccount } =
      App.data;

    const state = {
      currentIndex: 0,
      isPlaying: false,
      isRandom: false,
      isRepeat: false,
      currentAccountId: DEFAULT_ACCOUNT_ID,
      songs: [],
    };

    const audioPlayer = App.services.createAudioPlayer(elements.audio);

    function getCurrentSong() {
      return state.songs[state.currentIndex] || null;
    }

    function loadCurrentSong() {
      const song = getCurrentSong();
      playerView.renderSong(song);
      if (song) {
        audioPlayer.load(song.path);
      }
    }

    function getRandomIndex() {
      if (state.songs.length <= 1) return 0;
      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * state.songs.length);
      } while (newIndex === state.currentIndex);
      return newIndex;
    }

    function stepTrack(delta) {
      if (state.songs.length === 0) return;
      if (state.isRandom) {
        state.currentIndex = getRandomIndex();
      } else {
        state.currentIndex =
          (state.currentIndex + delta + state.songs.length) %
          state.songs.length;
      }
      loadCurrentSong();
      playlistView.render(state.songs, state.currentIndex);
      playlistView.scrollActiveIntoView();
      audioPlayer.play();
    }

    function selectSong(index) {
      if (index < 0 || index >= state.songs.length) return;
      state.currentIndex = index;
      loadCurrentSong();
      playlistView.render(state.songs, state.currentIndex);
      audioPlayer.play();
    }

    function setAccount(accountId, { autoplay = false } = {}) {
      if (!isValidAccount(accountId)) {
        return false;
      }
      audioPlayer.pause();
      playerView.setProgress(0);
      state.currentAccountId = accountId;
      state.songs = getSongsForAccount(accountId);
      state.currentIndex = 0;
      loadCurrentSong();
      playlistView.render(state.songs, state.currentIndex);
      accountView.render(getAccount(accountId));
      if (autoplay) {
        audioPlayer.play();
      }
      return true;
    }

    const playerView = App.ui.createPlayerView(elements, {
      onTogglePlay: () => {
        if (state.isPlaying) {
          audioPlayer.pause();
        } else {
          audioPlayer.play();
        }
      },
      onNext: () => stepTrack(1),
      onPrev: () => stepTrack(-1),
      onToggleRandom: () => {
        state.isRandom = !state.isRandom;
        if (state.isRandom) {
          state.isRepeat = false;
        }
        playerView.setModes({
          isRandom: state.isRandom,
          isRepeat: state.isRepeat,
        });
      },
      onToggleRepeat: () => {
        state.isRepeat = !state.isRepeat;
        if (state.isRepeat) {
          state.isRandom = false;
        }
        playerView.setModes({
          isRandom: state.isRandom,
          isRepeat: state.isRepeat,
        });
      },
      onSeek: (percent) => {
        audioPlayer.seekPercent(percent);
      },
    });

    const playlistView = App.ui.createPlaylistView(
      elements,
      { escapeHtml },
      {
        onSelectSong: selectSong,
      },
    );

    const accountView = App.ui.createAccountView(elements, {
      onSwitchAccount: (accountId) =>
        setAccount(accountId, { autoplay: true }),
      onLayoutChange: syncDashboardHeight,
    });

    function init() {
      audioPlayer.bindEvents({
        onPlay: () => {
          state.isPlaying = true;
          playerView.setPlaying(true);
        },
        onPause: () => {
          state.isPlaying = false;
          playerView.setPlaying(false);
        },
        onTimeUpdate: () => {
          playerView.setProgress(audioPlayer.getProgressPercent());
        },
        onEnded: () => {
          if (state.isRepeat) {
            audioPlayer.play();
            return;
          }
          stepTrack(1);
        },
      });

      playerView.bindEvents();
      playlistView.bindEvents();
      accountView.bindEvents();

      setAccount(DEFAULT_ACCOUNT_ID);
      syncDashboardHeight();
      global.addEventListener("resize", syncDashboardHeight);
    }

    return {
      init,
    };
  }

  const app = createApp();
  app.init();
})(window);

