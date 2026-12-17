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



function createSongEntry(audio,name,cover){
  songs.push(
    {
      name: name,
      cover: cover,
      audio: audio
    }
  );
}

const songForm = document.getElementById("info-submit");
songForm.addEventListener('submit', function(event){
  event.preventDefault();
  
  const songAudio = document.getElementById("song").value;
  const songName = document.getElementById("song-name").value;
  const albumCover = document.getElementById("album-cover").value;

  createSongEntry(songAudio,songName,albumCover);

  }
)