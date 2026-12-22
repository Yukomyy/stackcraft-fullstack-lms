import React from "react";

export function InlineRichText({ text }: { text: string }) {
  if (!text) return null;
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith("`") && tok.endsWith("`") && tok.length >= 2) {
          return (
            <code
              key={i}
              className="rounded-md px-1.5 py-0.5 font-mono text-[0.88em] font-semibold"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--accent-primary)",
              }}
            >
              {tok.slice(1, -1)}
            </code>
          );
        }
        if (tok.startsWith("**") && tok.endsWith("**") && tok.length >= 4) {
          return (
            <strong key={i} className="font-bold" style={{ color: "var(--fg-primary)" }}>
              {tok.slice(2, -2)}
            </strong>
          );
        }
        if (tok.startsWith("*") && tok.endsWith("*") && tok.length >= 2) {
          return (
            <em key={i} className="italic">
              {tok.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
    </>
  );
}

export function MarkdownProse({ content }: { content: string }) {
  if (!content) return null;
  const blocks = content.split(/\n{2,}/);
  return (
    <div className="space-y-3 text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith("> ")) {
          return (
            <blockquote
              key={idx}
              className="rounded-xl border-l-4 px-3.5 py-2.5 text-sm"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderLeftColor: "var(--accent-primary)",
                color: "var(--fg-primary)",
              }}
            >
              <InlineRichText text={trimmed.replace(/^>\s*/gm, "")} />
            </blockquote>
          );
        }
        return (
          <p key={idx}>
            <InlineRichText text={trimmed} />
          </p>
        );
      })}
    </div>
  );
}
