// Song Database
const songs = [
    {
        id: 1,
        title: "Blinding Lights",
        artist: "The Weeknd",
        duration: "3:20",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=BL",
        audioFile: "audio/song1.mp3"
    },
    {
        id: 2,
        title: "Levitating",
        artist: "Dua Lipa",
        duration: "3:23",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=DL",
        audioFile: "audio/song2.mp3"
    },
    {
        id: 3,
        title: "Shape of You",
        artist: "Ed Sheeran",
        duration: "3:53",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=ES",
        audioFile: "audio/song3.mp3"
    },
    {
        id: 4,
        title: "Dance Monkey",
        artist: "Tones and I",
        duration: "3:29",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=TI",
        audioFile: "audio/song4.mp3"
    },
    {
        id: 5,
        title: "Bad Guy",
        artist: "Billie Eilish",
        duration: "3:14",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=BE",
        audioFile: "audio/song5.mp3"
    },
    {
        id: 6,
        title: "Someone Like You",
        artist: "Adele",
        duration: "4:45",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=A",
        audioFile: "audio/song6.mp3"
    }
];

// Artists Database
const artists = [
    {
        id: 1,
        name: "The Weeknd",
        followers: "45M",
        image: "https://via.placeholder.com/300x300/1DB954/white?text=TW"
    },
    {
        id: 2,
        name: "Dua Lipa",
        followers: "38M",
        image: "https://via.placeholder.com/300x300/1DB954/white?text=DL"
    },
    {
        id: 3,
        name: "Ed Sheeran",
        followers: "52M",
        image: "https://via.placeholder.com/300x300/1DB954/white?text=ES"
    },
    {
        id: 4,
        name: "Adele",
        followers: "41M",
        image: "https://via.placeholder.com/300x300/1DB954/white?text=A"
    }
];

// Playlists Database
const playlists = [
    {
        id: 1,
        name: "Chill Vibes",
        description: "Relaxing beats for your downtime",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=CV",
        songs: [1, 3, 5]
    },
    {
        id: 2,
        name: "Workout Mix",
        description: "High energy tracks to pump you up",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=WM",
        songs: [2, 4, 6]
    },
    {
        id: 3,
        name: "Party Hits",
        description: "Dance all night long",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=PH",
        songs: [1, 2, 4]
    },
    {
        id: 4,
        name: "Study Session",
        description: "Focus and concentrate",
        cover: "https://via.placeholder.com/300x300/1DB954/white?text=SS",
        songs: [3, 5, 6]
    }
];

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressContainer = document.getElementById('progressContainer');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const currentSongTitle = document.getElementById('currentSongTitle');
const currentArtist = document.getElementById('currentArtist');
const currentAlbumArt = document.getElementById('currentAlbumArt');
const playlistGrid = document.getElementById('playlistGrid');
const artistGrid = document.getElementById('artistGrid');

// State Variables
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// Initialize Page
function init() {
    renderPlaylists();
    renderArtists();
    loadSong(0);
    attachEventListeners();
}

// Render Playlists
function renderPlaylists() {
    playlistGrid.innerHTML = playlists.map(playlist => `
        <div class="playlist-card" onclick="playPlaylist(${playlist.id})">
            <img src="${playlist.cover}" alt="${playlist.name}">
            <h4>${playlist.name}</h4>
            <p>${playlist.description}</p>
        </div>
    `).join('');
}

// Render Artists
function renderArtists() {
    artistGrid.innerHTML = artists.map(artist => `
        <div class="artist-card" onclick="playArtistSongs(${artist.id})">
            <img src="${artist.image}" alt="${artist.name}">
            <h4>${artist.name}</h4>
            <p>${artist.followers} monthly listeners</p>
        </div>
    `).join('');
}

// Load Song
function loadSong(index) {
    const song = songs[index];
    currentSongTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentAlbumArt.innerHTML = `<img src="${song.cover}" alt="${song.title}">`;
    audioPlayer.src = song.audioFile;
    
    audioPlayer.addEventListener('loadedmetadata', () => {
        durationEl.textContent = formatTime(audioPlayer.duration);
    });
}

// Play Song
function playSong() {
    audioPlayer.play();
    isPlaying = true;
    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

// Pause Song
function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
}

// Toggle Play/Pause
function togglePlayPause() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Next Song
function nextSong() {
    if (isShuffle) {
        currentSongIndex = Math.floor(Math.random() * songs.length);
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(currentSongIndex);
    playSong();
}

// Previous Song
function prevSong() {
    if (currentSongIndex === 0) {
        currentSongIndex = songs.length - 1;
    } else {
        currentSongIndex--;
    }
    loadSong(currentSongIndex);
    playSong();
}

// Update Progress Bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    currentTimeEl.textContent = formatTime(currentTime);
}

// Set Progress
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}

// Format Time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Play Playlist
function playPlaylist(playlistId) {
    const playlist = playlists.find(p => p.id === playlistId);
    if (playlist && playlist.songs.length > 0) {
        currentSongIndex = playlist.songs[0] - 1;
        loadSong(currentSongIndex);
        playSong();
    }
}

// Play Artist Songs
function playArtistSongs(artistId) {
    const artist = artists.find(a => a.id === artistId);
    const artistSongs = songs.filter(song => song.artist === artist.name);
    if (artistSongs.length > 0) {
        currentSongIndex = songs.findIndex(s => s.id === artistSongs[0].id);
        loadSong(currentSongIndex);
        playSong();
    }
}

// Toggle Shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    const shuffleBtn = document.getElementById('shuffleBtn');
    if (isShuffle) {
        shuffleBtn.style.color = '#1DB954';
    } else {
        shuffleBtn.style.color = '#b3b3b3';
    }
}

// Toggle Repeat
function toggleRepeat() {
    isRepeat = !isRepeat;
    const repeatBtn = document.getElementById('repeatBtn');
    if (isRepeat) {
        repeatBtn.style.color = '#1DB954';
        audioPlayer.loop = true;
    } else {
        repeatBtn.style.color = '#b3b3b3';
        audioPlayer.loop = false;
    }
}

// Handle Song End
function handleSongEnd() {
    if (isRepeat) {
        playSong();
    } else {
        nextSong();
    }
}

// Attach Event Listeners
function attachEventListeners() {
    playPauseBtn.addEventListener('click', togglePlayPause);
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    progressContainer.addEventListener('click', setProgress);
    audioPlayer.addEventListener('ended', handleSongEnd);
    document.getElementById('shuffleBtn').addEventListener('click', toggleShuffle);
    document.getElementById('repeatBtn').addEventListener('click', toggleRepeat);
    
    // Volume Control
    const volumeSlider = document.querySelector('.volume-slider');
    const volumeProgress = document.getElementById('volumeProgress');
    volumeSlider.addEventListener('click', (e) => {
        const width = volumeSlider.clientWidth;
        const clickX = e.offsetX;
        const volume = clickX / width;
        audioPlayer.volume = volume;
        volumeProgress.style.width = `${volume * 100}%`;
    });
}

// Initialize App
init();