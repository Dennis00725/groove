import { useState } from "react";
import { MdShuffle, MdSkipPrevious, MdSkipNext, MdRepeat, MdPlayArrow, MdPause, MdVolumeUp, MdFavorite } from "react-icons/md";
import type { Track } from "../data/mock";
import "./PlayerBar.css";

// The "now playing" bar at the bottom. Real audio arrives with the Groove API.
export default function PlayerBar({ track }: { track: Track }) {
  const [playing, setPlaying] = useState(false);

  return (
    <footer className="player">
      <div className="np">
        <i style={{ background: track.art }} />
        <div>
          <b>{track.title}</b>
          <small>{track.artist}</small>
        </div>
        <MdFavorite className="liked" />
      </div>

      <div className="ctrl">
        <div className="btns">
          <button aria-label="Shuffle"><MdShuffle /></button>
          <button aria-label="Previous"><MdSkipPrevious /></button>
          <button className="pp" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
            {playing ? <MdPause /> : <MdPlayArrow />}
          </button>
          <button aria-label="Next"><MdSkipNext /></button>
          <button aria-label="Repeat"><MdRepeat /></button>
        </div>
        <div className="prog">
          1:24
          <div className="track-bar"><i style={{ width: "38%" }} /></div>
          {track.duration}
        </div>
      </div>

      <div className="vol">
        <MdVolumeUp />
        <div className="track-bar"><i style={{ width: "70%" }} /></div>
      </div>
    </footer>
  );
}
