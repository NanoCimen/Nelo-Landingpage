export type ActiveState = 'descubre' | 'comparte' | 'califica' | null;

export interface NavWordProps {
  word: string;
  label: string; // The text to display
  activeState: ActiveState;
  targetState: ActiveState;
  onHover: (state: ActiveState) => void;
  color: string;
}
