console.log("welcome to spotify");

let songIndex = 0;
let audioElement = new Audio("songs/1.mp3");
let Masterplay = document.getElementById("masterplay");
let myprogressbar = document.getElementById("myprogressBar");
let gif = document.getElementById("gif");
let songItem = Array.from(document.getElementsByClassName("songItem"));

let songs = [
  {
    songName: "salam-e-ishq",
    filepath: "songs/1.mp3",
    coverpath: "cover/1.jpg",
  },
  {
    songName: "salajhvfdskuhsm-e-67uuwjdfhjdf",
    filepath: "songs/2.mp3",
    coverpath: "cover/2.jpg",
  },
  {
    songName: "salamxhbkvbskuvg-e-ishq",
    filepath: "songs/3.mp3",
    coverpath: "cover/3.jpg",
  },
  {
    songName: "salamdhgvksdsgvu-e-ishq",
    filepath: "songs/4.mp3",
    coverpath: "cover/4.jpg",
  },
  {
    songName: "salam-efhjagfiauef-ishq",
    filepath: "songs/5.mp3",
    coverpath: "cover/5.jpg",
  },
  {
    songName: "ye-tumhari-dilsalam-e-ishq",
    filepath: "songs/2.mp3",
    coverpath: "cover/6.jpg",
  },
  {
    songName: "tum-mere-sabkuch-salam-e-ishq",
    filepath: "songs/2.mp3",
    coverpath: "cover/7.jpg",
  },
  {
    songName: "bhuladena-tumhesalam-e-ishq",
    filepath: "songs/2.mp3",
    coverpath: "cover/8.jpg",
  },
  {
    songName: "jana-samjho-na-salam-e-ishq",
    filepath: "songs/2.mp3",
    coverpath: "cover/9.jpg",
  },
  {
    songName: "jana-samjho-na-salam-jfe-ishq",
    filepath: "songs/4.mp3",
    coverpath: "cover/10.jpg",
  },
];

songItem.forEach((element, i) => {
  // console.log(element, i);

  element.getElementsByTagName("img")[0].src = songs[i].coverpath;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// audioElement.play();
//handle play/pause click
Masterplay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    Masterplay.classList.remove("fa-circle-play");
    Masterplay.classList.add("fa-circle-pause");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    Masterplay.classList.remove("fa-circle-pause");
    Masterplay.classList.add("fa-circle-play");
    gif.style.opacity = 0;
  }
});
//listen to events
audioElement.addEventListener("timeupdate", () => {
  //update seekbar
  progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  myprogressbar.value = progress;
});
myprogressbar.addEventListener("change", () => {
  audioElement.currentTime =
    (myprogressbar.value * audioElement.duration) / 100;
});
const makeallplays = () => {
  Array.from(document.getElementsByClassName("songitemPlay")).forEach(
    (element) => {
      element.classList.remove("fa-circle-pause");
      element.classList.add("fa-circle-play");
    }
  );
};

Array.from(document.getElementsByClassName("songitemPlay")).forEach(
  (element) => {
    element.addEventListener("click", (e) => {
      songIndex = parseInt(e.target.id);
      console.log(e.target);
      makeallplays();
      e.target.classList.remove("fa-circle-play");
      e.target.classList.add("fa-circle-pause");
      audioElement.src = `songs/${songIndex + 1}.mp3`;
      audioElement.currentTime = 0;
      audioElement.play();
      Masterplay.classList.remove("fa-circle-play");
      Masterplay.classList.add("fa-circle-pause");
    });
  }
);
document.getElementById("next").addEventListener("click", () => {
  if (songIndex >= 9) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }
  audioElement.src = `songs/${songIndex + 1}.mp3`;
  audioElement.currentTime = 0;
  audioElement.play();

  makeallplays(); // reset all to play
  document.getElementById(songIndex).classList.remove("fa-circle-play");
  document.getElementById(songIndex).classList.add("fa-circle-pause");

  Masterplay.classList.remove("fa-circle-play");
  Masterplay.classList.add("fa-circle-pause");
});

document.getElementById("previous").addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex = 0;
  } else {
    songIndex -= 1;
  }
  audioElement.src = `songs/${songIndex + 1}.mp3`;
  audioElement.currentTime = 0;
  audioElement.play();

  makeallplays(); // reset all to play
  document.getElementById(songIndex).classList.remove("fa-circle-play");
  document.getElementById(songIndex).classList.add("fa-circle-pause");

  Masterplay.classList.remove("fa-circle-play");
  Masterplay.classList.add("fa-circle-pause");
});
