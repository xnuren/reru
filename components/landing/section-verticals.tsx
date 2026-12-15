/**
 * Paired vertical dotted borders at a container's left/right edges
 * (outer line on the edge, inner line 24px in). Shared by the
 * verify-action and spam-check sections so their lines align and
 * attach across the section boundary.
 */
export function SectionVerticals({ fadeTop = false }: { fadeTop?: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${
        fadeTop ? "[mask-image:linear-gradient(to_bottom,transparent_0%,black_35%)]" : ""
      }`}
    >
      {["left-0", "left-6", "right-6", "right-0"].map((pos) => (
        <span
          key={pos}
          className={`absolute inset-y-0 ${pos} w-px`}
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 2px, transparent 2px, transparent 8px)",
          }}
        />
      ))}
    </div>
  );
}
