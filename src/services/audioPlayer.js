((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  function createAudioPlayer(audioElement) {
    function load(src) {
      audioElement.src = src;
    }

    function play() {
      const playRequest = audioElement.play();
      if (playRequest && typeof playRequest.catch === "function") {
        playRequest.catch((error) => {
          if (error.name !== "AbortError") {
            console.error("Audio playback failed:", error);
          }
        });
      }
    }

    function pause() {
      audioElement.pause();
    }

    function seekPercent(percent) {
      if (!Number.isFinite(audioElement.duration) || audioElement.duration <= 0) {
        return;
      }
      audioElement.currentTime = (audioElement.duration / 100) * Number(percent);
    }

    function getProgressPercent() {
      if (!Number.isFinite(audioElement.duration) || audioElement.duration <= 0) {
        return 0;
      }
      return Math.floor((audioElement.currentTime / audioElement.duration) * 100);
    }

    function bindEvents({ onPlay, onPause, onTimeUpdate, onEnded }) {
      audioElement.onplay = onPlay;
      audioElement.onpause = onPause;
      audioElement.ontimeupdate = onTimeUpdate;
      audioElement.onended = onEnded;
    }

    return {
      load,
      play,
      pause,
      seekPercent,
      getProgressPercent,
      bindEvents,
    };
  }

  App.services = App.services || {};
  App.services.createAudioPlayer = createAudioPlayer;
})(window);

