const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

const playlistUL = document.querySelector("#playlists-grid")

playlists.forEach(playlist => {
  // create
  const playlistLi = document.createElement("li")
  const playlistTitleP = document.createElement("p")
  const playlistImg = document.createElement("img")

  // modify
  playlistLi.classList.add("playlist-card")
  playlistTitleP.textContent = `${playlist.title}`
  playlistImg.src = playlist.image
  playlistImg.alt = playlist.description

  // append
  playlistLi.append(playlistImg, playlistTitleP)
  playlistUL.append(playlistLi)
})

// event listener 

const nowPlayingSpan = document.querySelector("#now-playing-title")
playlistUL.addEventListener("click", (event) => {
  const currentSel = document.querySelector(".playlist-card.selected")
  if (currentSel) {
    currentSel.classList.remove("selected")
  }
  const clickedLi = event.target.closest('li');
  clickedLi.classList.add("selected")
  nowPlayingSpan.textContent = `${event.target.textContent}`
})