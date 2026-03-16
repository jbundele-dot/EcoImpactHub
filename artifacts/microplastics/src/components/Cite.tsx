import { citations } from "../citations";

interface CiteProps {
  ids: number[];
}

export default function Cite({ ids }: CiteProps) {
  return (
    <>
      {ids.map((id, i) => {
        const cite = citations.find((c) => c.id === id);
        if (!cite) return null;
        const tooltip = `${cite.authors} (${cite.year}). ${cite.title}. ${cite.journal}${cite.vol ? `, ${cite.vol}` : ""}.`;
        return (
          <sup key={id} style={{ marginLeft: "1px" }}>
            <a
              href="#sources"
              title={tooltip}
              aria-label={`Source ${id}: ${cite.authors} (${cite.year})`}
              style={{
                display: "inline-block",
                fontSize: "0.65rem",
                fontWeight: 700,
                color: "hsl(198 80% 35%)",
                textDecoration: "none",
                background: "hsl(198 80% 35% / 0.10)",
                borderRadius: "3px",
                padding: "0 3px",
                lineHeight: "1.4",
                transition: "background 0.15s",
                verticalAlign: "super",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "hsl(198 80% 35% / 0.22)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background =
                  "hsl(198 80% 35% / 0.10)";
              }}
            >
              {id}
            </a>
            {i < ids.length - 1 && (
              <span style={{ fontSize: "0.6rem", color: "hsl(198 80% 35%)" }}>,</span>
            )}
          </sup>
        );
      })}
    </>
  );
}
