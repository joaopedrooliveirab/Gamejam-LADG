interface AudioControlsProps {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  onMasterVolumeChange: (value: number) => void;
  onMusicVolumeChange: (value: number) => void;
  onSfxVolumeChange: (value: number) => void;
  onMutedChange: (value: boolean) => void;
}

export function AudioControls({
  masterVolume,
  musicVolume,
  sfxVolume,
  muted,
  onMasterVolumeChange,
  onMusicVolumeChange,
  onSfxVolumeChange,
  onMutedChange,
}: AudioControlsProps) {
  const controls = [
    { id: 'master-volume', label: 'Volume geral', value: masterVolume, onChange: onMasterVolumeChange },
    { id: 'music-volume', label: 'Volume da música', value: musicVolume, onChange: onMusicVolumeChange },
    { id: 'sfx-volume', label: 'Volume dos efeitos', value: sfxVolume, onChange: onSfxVolumeChange },
  ];

  return (
    <fieldset className="audio-controls">
      <legend>Preferências de áudio</legend>
      {controls.map(({ id, label, value, onChange }) => (
        <div className="settings-range" key={id}>
          <label htmlFor={id}>{label}</label>
          <output htmlFor={id}>{value}%</output>
          <input
            id={id}
            type="range"
            min="0"
            max="100"
            step="1"
            value={value}
            onChange={(event) => onChange(Number(event.currentTarget.value))}
          />
        </div>
      ))}
      <label className="settings-toggle">
        <input
          type="checkbox"
          checked={muted}
          onChange={(event) => onMutedChange(event.currentTarget.checked)}
        />
        Silenciar áudio (preferência)
      </label>
      <p role="status" aria-live="polite">
        A reprodução de áudio ainda não está disponível; estas preferências ficam prontas para
        áudio futuro.
      </p>
    </fieldset>
  );
}
