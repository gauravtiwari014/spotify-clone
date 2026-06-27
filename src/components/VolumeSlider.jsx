import "./VolumeSlider.css";

function VolumeSlider({
  volume,
  onChange,
}) {

  const handleVolume = (e) => {
    onChange(Number(e.target.value));
  };

  return (
    <input
      className="volume-slider"
      type="range"
      min="0"
      max="1"
      step="0.01"
      value={volume}
      onChange={handleVolume}
    />
  );
}

export default VolumeSlider;