import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  getCharacterSpritePath,
  getNextSpriteFrame,
  type CharacterFrame,
  type KaiState,
  type OmnicorpState,
} from './characterSpriteResources';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';

export type CharacterSpriteProps =
  | {
      character: 'kai';
      state: KaiState;
      frame?: CharacterFrame;
      className?: string;
      decorative?: boolean;
      alt?: string;
      animated?: boolean;
      paused?: boolean;
      reduceEffects?: boolean;
    }
  | {
      character: 'omnicorp';
      state: OmnicorpState;
      frame?: CharacterFrame;
      className?: string;
      decorative?: boolean;
      alt?: string;
          animated?: boolean;
          paused?: boolean;
          reduceEffects?: boolean;
    };

export function CharacterSprite(props: CharacterSpriteProps) {
      const {
        character,
        state,
        frame,
        className = '',
        decorative = false,
        animated = true,
        paused,
        reduceEffects,
      } = props;
      const storePaused = useGameStore((state) => state.isPaused);
      const storeReduceEffects = useSettingsStore((state) => state.reduceEffects);
      const prefersReducedMotion = useReducedMotion();
      const shouldPause = paused ?? storePaused;
      const shouldReduceEffects =
        reduceEffects === true
        || storeReduceEffects
        || prefersReducedMotion === true;
      const [animatedFrame, setAnimatedFrame] = useState<CharacterFrame>(frame ?? 1);
  const [failedSource, setFailedSource] = useState<string | null>(null);
      const selectedFrame = frame ?? animatedFrame;
      const source = getCharacterSpritePath(character, state, selectedFrame);
  const failed = failedSource === source;
  const defaultAlt =
    character === 'kai'
      ? `Kai em pose ${state}`
      : `Omnicorp em pose ${state}`;
  const alt = props.alt ?? defaultAlt;

  useEffect(() => {
    if (!animated || shouldPause || shouldReduceEffects || frame !== undefined) return;

    if (state === 'attack' || state === 'shutdown') {
      if (animatedFrame === 2) return;
      const timeout = window.setTimeout(() => setAnimatedFrame(2), 280);
      return () => window.clearTimeout(timeout);
    }

    const interval = window.setInterval(() => {
      setAnimatedFrame((current) => getNextSpriteFrame(state, current));
    }, state === 'scanner' ? 700 : state === 'alert' ? 650 : 900);
    return () => window.clearInterval(interval);
  }, [animated, animatedFrame, frame, shouldPause, shouldReduceEffects, state]);

  return (
    <div
      className={`character-sprite character-sprite--${character} ${className}`.trim()}
      aria-hidden={decorative ? true : undefined}
    >
      {failed ? (
        <span
          className="character-sprite__fallback"
          role={decorative ? undefined : 'img'}
          aria-label={decorative ? undefined : alt}
        >
          {character === 'kai' ? 'KAI' : 'OMNI'}
        </span>
      ) : (
        <img
          src={source}
          alt={decorative ? '' : alt}
          width={192}
          height={192}
          draggable={false}
          onError={() => setFailedSource(source)}
        />
      )}
    </div>
  );
}
