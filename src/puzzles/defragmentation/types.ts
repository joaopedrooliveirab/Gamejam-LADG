export interface DataFragment {
  id: string;
  character: string;
  sourceIndex: number;
  slotIndex: number | null;
}

export interface DefragmentationRound {
  roundNumber: 1 | 2 | 3;
  word: string;
  hint: string;
  durationSeconds: number;
}

export interface FragmentAnswer {
  fragments: DataFragment[];
  slots: Array<DataFragment | null>;
}
