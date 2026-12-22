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

let currentSong;

let audioElement = document.getElementById("song-player");

function changeCurrentSong(song){ //DICTIONARY VALUE
  console.log("asda");
  currentSong = song;
  audioElement.src = song.audio
  document.getElementById("song-title").textContent = song.name
  document.getElementById("song-image").src = song.cover;
}

function createSongEntry(audio, name, cover) {
  songs.push({
    name: name,
    cover: cover,
    audio: audio,
  });

  return songs.length - 1; //index
}



function play(){
  audioElement.play();
  playButton.classList.remove("pause");
  playButton.querySelector("i").classList.remove("fa-circle-play");
  playButton.classList.add("play");
  playButton.querySelector("i").classList.add("fa-circle-pause");
}

function pause(){
  audioElement.pause();
  playButton.classList.remove("play");
  playButton.querySelector("i").classList.remove("fa-circle-pause");
  playButton.classList.add("pause");
  playButton.querySelector("i").classList.add("fa-circle-play");
}

let playButton = document.getElementById("play-button")
playButton.classList.add("pause");
playButton.querySelector("i").classList.add("fa-circle-play");
playButton.querySelector("i").classList.add("fa-solid");
playButton.querySelector("i").classList.add("fa-2x");

playButton.addEventListener("click", function(event){
  console.log("clickk");
  switch (playButton.classList.contains("pause")){
    case true:
      play();
      break;
    case false:
      pause();
      break;
  }
})

function addToQueueAndUpdatePlaylist(song) {
  queue.push(song);
  let listElement = document.createElement("li");
  listElement.innerHTML = `<button>${song.name}<img src="${song.cover}"></button>`;
  listElement.classList.add("playlist-song");
  listElement.id = song.name;

  listElement.addEventListener("click", function(){changeCurrentSong(song)});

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
