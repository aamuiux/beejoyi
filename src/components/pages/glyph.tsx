/** Line drawings used by the brand and education pages. */
export const glyphs = {
  shield: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 9l2 2 4-4",
  growth: "M4 19h16M5 15l4-4 3 3 7-7m-4 0h4v4",
  noLink: "M10 14l-1 1a3.5 3.5 0 0 1-5-5l2-2m8 2l1-1a3.5 3.5 0 0 1 5 5l-2 2M4 4l16 16",
  hourglass: "M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9m8-18c0 5-8 5-8 9s8 4 8 9",
  hidden: "M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6Zm9-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 20L20 4",
  hub: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0 0V4m0 11v5m-3-8H4m11 0h5",
  chart: "M4 20V4m0 16h16M8 16v-4m4 4V8m4 8v-6",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7Z",
  link: "M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1m2 3a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1",
  school: "M3 9l9-5 9 5-9 5-9-5Zm4 3v5c3 2 7 2 10 0v-5m4-3v6",
  teacher: "M4 5h16v11H4zM9 20l3-4 3 4M8 9h8M8 12h5",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
  family: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 9a5 5 0 0 1 10 0M17 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm-2 3a4 4 0 0 1 6 4",
};

export function Glyph({ d, className = "size-6" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
