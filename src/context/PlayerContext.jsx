import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import arijit from "../assets/artists/arijit.jpg";
import atif from "../assets/artists/atif.jpg";
import jubin from "../assets/artists/jubin.jpg";
import shreya from "../assets/artists/shreya.jpg";

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(new Audio());

  const playlist = [
    {
      id: 1,
      title: "Kesariya",
      artist: "Arijit Singh",
      cover: arijit,
      audio: "/songs/kesariya.mp3",
    },
    {
      id: 2,
      title: "Jeene Laga Hoon",
      artist: "Atif Aslam",
      cover: atif,
      audio: "/songs/jeene.mp3",
    },
    {
      id: 3,
      title: "Raataan Lambiyan",
      artist: "Jubin Nautiyal",
      cover: jubin,
      audio: "/songs/raataan.mp3",
    },
    {
      id: 4,
      title: "Agar Tum Saath Ho",
      artist: "Shreya Ghoshal",
      cover: shreya,
      audio: "/songs/agar.mp3",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const [currentSong, setCurrentSong] = useState(
    playlist[0]
  );

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [volume, setVolume] =
    useState(0.7);

  const [progress, setProgress] =
    useState(0);

  const [duration, setDuration] =
    useState(0);

  const [repeat, setRepeat] =
    useState(false);

  const [shuffle, setShuffle] =
    useState(false);

  useEffect(() => {
    audioRef.current.src =
      currentSong.audio;
  }, [currentSong]);

  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    const songEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextSong();
      }
    };

    audio.addEventListener(
      "timeupdate",
      updateProgress
    );

    audio.addEventListener(
      "ended",
      songEnded
    );

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateProgress
      );

      audio.removeEventListener(
        "ended",
        songEnded
      );
    };
  });

  const playSong = () => {
    audioRef.current.play();
    setIsPlaying(true);
  };

  const pauseSong = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseSong();
    } else {
      playSong();
    }
  };

  const nextSong = () => {
    let next;

    if (shuffle) {
      next = Math.floor(
        Math.random() * playlist.length
      );
    } else {
      next =
        (currentIndex + 1) %
        playlist.length;
    }

    setCurrentIndex(next);
    setCurrentSong(playlist[next]);

    setTimeout(() => {
      audioRef.current.play();
      setIsPlaying(true);
    }, 100);
  };

  const previousSong = () => {
    let prev =
      currentIndex - 1;

    if (prev < 0)
      prev =
        playlist.length - 1;

    setCurrentIndex(prev);
    setCurrentSong(playlist[prev]);

    setTimeout(() => {
      audioRef.current.play();
      setIsPlaying(true);
    }, 100);
  };

  const seekSong = (time) => {
    audioRef.current.currentTime =
      time;

    setProgress(time);
  };

  return (
    <PlayerContext.Provider
      value={{
        playlist,
        currentSong,
        currentIndex,
        isPlaying,
        progress,
        duration,
        volume,
        repeat,
        shuffle,

        playSong,
        pauseSong,
        togglePlay,

        nextSong,
        previousSong,

        seekSong,

        setVolume,

        setRepeat,

        setShuffle,

        setCurrentSong,
        setCurrentIndex,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () =>
  useContext(PlayerContext);