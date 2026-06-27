import "./ProgressBar.css";

function ProgressBar({
  progress,
  duration,
  onSeek,
}) {
  const handleChange = (e) => {
    onSeek(Number(e.target.value));
  };

  return (
    <input
      className="progress-bar"
      type="range"
      min="0"
      max={duration || 0}
      value={progress}
      onChange={handleChange}
    />
  );
}

export default ProgressBar;