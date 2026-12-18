import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
/*import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'*/

const body = document.querySelector("body");
body.classList.add("light");

document
  .getElementById("light-mode-toggle")
  .addEventListener("click", function () {
    switch (body.classList.contains("light")) {
      case true:
        body.classList.remove("light");
        body.classList.add("dark");
        break;
      default:
        body.classList.remove("dark");
        body.classList.add("light");
        break;
    }
  });

let songs = [];
let queue = [];

function createSongEntry(audio, name, cover) {
  songs.push({
    name: name,
    cover: cover,
    audio: audio,
  });

  return songs.length - 1; //index
}

function addToQueueAndUpdatePlaylist(song) {
  queue.push(song);
  let listElement = document.createElement("li");
  listElement.innerHTML = `<button>${song.name}<img scr="${song.cover}"></button>`;
  listElement.classList.add("playlist-song");
  listElement.id = song.name;

  document
    .getElementById("playlist-song-container")
    .insertAdjacentElement("afterbegin", listElement);
}

const songForm = document.getElementById("info-submit");
songForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const songAudio = URL.createObjectURL(
    document.getElementById("song").files[0],
  );
  const songName = document.getElementById("song-name").value;
  const albumCover = URL.createObjectURL(
    document.getElementById("album-cover").files[0],
  );

  const indexOfSong = createSongEntry(songAudio, songName, albumCover);
  addToQueueAndUpdatePlaylist(songs[indexOfSong]);
});
