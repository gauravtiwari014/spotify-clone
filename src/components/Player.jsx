import {
  FaPlay,
  FaPause,
  FaStepForward,
  FaStepBackward,
  FaRandom,
  FaRedo,
  FaVolumeUp,
} from "react-icons/fa";

import { usePlayer } from "../context/PlayerContext";

import ProgressBar from "./ProgressBar";
import VolumeSlider from "./VolumeSlider";

import formatTime from "../utils/formatTime";

import "./Player.css";

function Player() {

  const {

    currentSong,

    isPlaying,

    togglePlay,

    nextSong,

    previousSong,

    progress,

    duration,

    seekSong,

    volume,

    setVolume,

    shuffle,

    setShuffle,

    repeat,

    setRepeat,

  } = usePlayer();

  if (!currentSong) return null;

  return (

    <div className="player">

      {/* LEFT */}

      <div className="player-left">

        <img
          src={currentSong.cover}
          alt={currentSong.title}
          className="cover"
        />

        <div className="song-info">

          <h4>
            {currentSong.title}
          </h4>

          <p>
            {currentSong.artist}
          </p>

        </div>

      </div>

      {/* CENTER */}

      <div className="player-center">

        <div className="controls">

          <button

            className={
              shuffle
                ? "active"
                : ""
            }

            onClick={() =>
              setShuffle(
                !shuffle
              )
            }

          >
            <FaRandom />
          </button>

          <button
            onClick={
              previousSong
            }
          >
            <FaStepBackward />
          </button>

          <button

            className="play-button"

            onClick={
              togglePlay
            }

          >

            {isPlaying ? (
              <FaPause />
            ) : (
              <FaPlay />
            )}

          </button>

          <button
            onClick={
              nextSong
            }
          >
            <FaStepForward />
          </button>

          <button

            className={
              repeat
                ? "active"
                : ""
            }

            onClick={() =>
              setRepeat(
                !repeat
              )
            }

          >
            <FaRedo />
          </button>

        </div>

        <div className="progress-container">

          <span>
            {formatTime(
              progress
            )}
          </span>

          <ProgressBar
            progress={progress}
            duration={duration}
            onSeek={seekSong}
          />

          <span>
            {formatTime(
              duration
            )}
          </span>

        </div>

      </div>
            {/* RIGHT */}

      <div className="player-right">

        <FaVolumeUp className="volume-icon" />

        <VolumeSlider
          volume={volume}
          onChange={setVolume}
        />

      </div>

    </div>

  );

}

export default Player;