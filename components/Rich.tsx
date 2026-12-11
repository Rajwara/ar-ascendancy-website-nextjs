/** Renders the client's own emphasis from her board:
    text between ** … ** is set semibold, text between __ … __ is underlined. */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*|__.+?__)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold">
            {p.slice(2, -2)}
          </strong>
        ) : p.startsWith("__") && p.endsWith("__") ? (
          <span key={i} className="rich-u">
            {p.slice(2, -2)}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}
