/** Splits a heading into words that rise one after another. Screen readers still get normal text. */
export function SplitText({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((word, i, all) => (
        <span key={i}>
          <span className="word" style={{ "--i": from + i } as React.CSSProperties}>
            {word}
          </span>
          {i < all.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
