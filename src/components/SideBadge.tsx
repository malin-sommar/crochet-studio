/** "Right side facing" / "Wrong side facing", big and in different colors, for crochet modes. */
export function SideBadge({ rightSide, note }: { rightSide: boolean; note?: string }) {
  return (
    <p className={`side ${rightSide ? 'rs' : 'ws'}`} data-testid="side">
      {rightSide ? 'Right side facing' : 'Wrong side facing'}
      {note && <span className="small">{note}</span>}
    </p>
  );
}
