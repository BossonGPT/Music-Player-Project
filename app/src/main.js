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
  console.log(song);
  currentSong = song;
  audioElement.src = song.audio
  document.getElementById("song-title").textContent = song.name
  document.getElementById("artist-name").textContent = song.artist
  document.getElementById("song-image").src = song.cover;
}

function createSongEntry(audio, name, cover, artist) {
  songs.push({
    name: name || "unknown",
    artist: artist || "",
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
  console.log(song);
  listElement.innerHTML = `<button class="orbitron-medium"><img src="${song.cover}"><p>${song.name}<br>${song.artist}</p></button>`;
  listElement.classList.add("playlist-song");
  listElement.id = song.name;

  listElement.addEventListener("click", function(){changeCurrentSong(song)});

  document
    .getElementById("playlist-song-container")
    .insertAdjacentElement("afterbegin", listElement);
}

const songForm = document.getElementById("form-submit");
songForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const songAudio = URL.createObjectURL(
    document.getElementById("form-song").files[0],
  );
  const songName = document.getElementById("form-song-name").value;
  const artistName = document.getElementById("form-artist-name").value;
  const albumCover = URL.createObjectURL(
    document.getElementById("form-album-cover").files[0],
  );

  const indexOfSong = createSongEntry(songAudio, songName, albumCover,artistName);
  addToQueueAndUpdatePlaylist(songs[indexOfSong]);
});


import wax from "./template-songs/wax-onett/Bee Swarm Simulator OST - Wax.mp3";
import bssImage from "./template-songs/wax-onett/Basic_Bee_OriginalIcon.png";


console.log(wax,bssImage);

addToQueueAndUpdatePlaylist(songs[createSongEntry(wax,"Wax",bssImage,"Onett")]);