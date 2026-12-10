import { AudioControls } from '../ui/AudioControls';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { useSettingsStore } from '../../store/settingsStore';

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  const masterVolume = useSettingsStore((state) => state.masterVolume);
  const musicVolume = useSettingsStore((state) => state.musicVolume);
  const sfxVolume = useSettingsStore((state) => state.sfxVolume);
  const muted = useSettingsStore((state) => state.muted);
  const reduceEffects = useSettingsStore((state) => state.reduceEffects);
  const setMasterVolume = useSettingsStore((state) => state.setMasterVolume);
  const setMusicVolume = useSettingsStore((state) => state.setMusicVolume);
  const setSfxVolume = useSettingsStore((state) => state.setSfxVolume);
  const setMuted = useSettingsStore((state) => state.setMuted);
  const setReduceEffects = useSettingsStore((state) => state.setReduceEffects);

  return (
    <Dialog title="Configurações" open={open} onRequestClose={onClose}>
      <AudioControls
        masterVolume={masterVolume}
        musicVolume={musicVolume}
        sfxVolume={sfxVolume}
        muted={muted}
        onMasterVolumeChange={setMasterVolume}
        onMusicVolumeChange={setMusicVolume}
        onSfxVolumeChange={setSfxVolume}
        onMutedChange={setMuted}
      />
      <label className="settings-toggle">
        <input
          type="checkbox"
          checked={reduceEffects}
          onChange={(event) => setReduceEffects(event.currentTarget.checked)}
        />
        Reduzir efeitos visuais
      </label>
      <p>As preferências de movimento do navegador também são respeitadas.</p>
      <Button autoFocus onClick={onClose}>Fechar configurações</Button>
    </Dialog>
  );
}
