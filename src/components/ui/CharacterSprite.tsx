import { useState } from 'react';
import {
  getCharacterSpritePath,
  type CharacterFrame,
  type KaiState,
  type OmnicorpState,
} from './characterSpriteResources';

export type CharacterSpriteProps =
  | {
      character: 'kai';
      state: KaiState;
      frame?: CharacterFrame;
      className?: string;
      decorative?: boolean;
      alt?: string;
    }
  | {
      character: 'omnicorp';
      state: OmnicorpState;
      frame?: CharacterFrame;
      className?: string;
      decorative?: boolean;
      alt?: string;
    };

export function CharacterSprite(props: CharacterSpriteProps) {
  const { character, state, frame = 1, className = '', decorative = false } = props;
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const source = getCharacterSpritePath(character, state, frame);
  const failed = failedSource === source;
  const defaultAlt =
    character === 'kai'
      ? `Kai em pose ${state}`
      : `Omnicorp em pose ${state}`;
  const alt = props.alt ?? defaultAlt;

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
