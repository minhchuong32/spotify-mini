((global) => {
  const App = (global.SpotifyMini = global.SpotifyMini || {});

  function createPlaylistView(elements, { escapeHtml }, handlers) {
    function render(songs, currentIndex) {
      const htmls = songs.map((song, index) => {
        const activeClass = index === currentIndex ? "active" : "";
        return `
          <div class="song ${activeClass}" data-index="${index}">
            <div
              class="thumb"
              style="background-image: url('${song.image}')"
            ></div>
            <div class="body">
              <h3 class="title">${escapeHtml(song.name)}</h3>
              <p class="author">${escapeHtml(song.singer)}</p>
            </div>
            <div class="option">
              <i class="fas fa-ellipsis-h"></i>
            </div>
          </div>
        `;
      });
      elements.playlist.innerHTML = htmls.join("");
    }

    function scrollActiveIntoView() {
      setTimeout(() => {
        const activeSong = elements.playlist.querySelector(".song.active");
        if (activeSong) {
          activeSong.scrollIntoView({
            behavior: "smooth",
            block: "end",
          });
        }
      }, 300);
    }

    function bindEvents() {
      elements.playlist.onclick = (event) => {
        const songNode = event.target.closest(".song:not(.active)");
        const optionNode = event.target.closest(".option");

        if (optionNode) {
          if (typeof handlers.onOptionClick === "function") {
            const parentSong = optionNode.closest(".song");
            if (parentSong) {
              handlers.onOptionClick(Number(parentSong.dataset.index));
            }
          }
          return;
        }

        if (songNode) {
          handlers.onSelectSong(Number(songNode.dataset.index));
        }
      };
    }

    return {
      render,
      scrollActiveIntoView,
      bindEvents,
    };
  }

  App.ui = App.ui || {};
  App.ui.createPlaylistView = createPlaylistView;
})(window);

