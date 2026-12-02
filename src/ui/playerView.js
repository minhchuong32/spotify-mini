((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  function createPlayerView(elements, handlers) {
    const cdWidth = elements.cd.offsetWidth;
    const cdThumbAnimate = elements.cdThumb.animate(
      [{ transform: "rotate(360deg)" }],
      {
        duration: 10000,
        iterations: Infinity,
      },
    );
    cdThumbAnimate.pause();

    function renderSong(song) {
      if (!song) {
        elements.heading.textContent = "Chưa có bài hát";
        elements.cdThumb.style.backgroundImage = "";
        return;
      }
      elements.heading.textContent = song.name;
      elements.cdThumb.style.backgroundImage = `url('${song.image}')`;
    }

    function setPlaying(isPlaying) {
      elements.player.classList.toggle("playing", isPlaying);
      if (isPlaying) {
        cdThumbAnimate.play();
      } else {
        cdThumbAnimate.pause();
      }
    }

    function setProgress(percent) {
      elements.progress.value = percent;
    }

    function setModes({ isRandom, isRepeat }) {
      elements.randomBtn.classList.toggle("active", isRandom);
      elements.repeatBtn.classList.toggle("active", isRepeat);
    }

    function bindEvents() {
      elements.playBtn.onclick = handlers.onTogglePlay;
      elements.nextBtn.onclick = handlers.onNext;
      elements.prevBtn.onclick = handlers.onPrev;
      elements.randomBtn.onclick = handlers.onToggleRandom;
      elements.repeatBtn.onclick = handlers.onToggleRepeat;
      elements.progress.oninput = (event) => {
        handlers.onSeek(event.target.value);
      };

      document.onscroll = () => {
        const scrollTop =
          window.scrollY || document.documentElement.scrollTop;
        const newCdWidth = cdWidth - scrollTop;
        elements.cd.style.width = newCdWidth > 0 ? `${newCdWidth}px` : "0px";
        elements.cd.style.opacity = cdWidth > 0 ? newCdWidth / cdWidth : 0;
      };
    }

    return {
      renderSong,
      setPlaying,
      setProgress,
      setModes,
      bindEvents,
    };
  }

  App.ui = App.ui || {};
  App.ui.createPlayerView = createPlayerView;
})(window);

