import React from "react";

function sanitizeHttpUrl(raw: string): string {
  try {
    const u = new URL(raw.trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
  } catch {
    return "";
  }
}

/**
 * Human-first prose renderer modeled after DataCraft:
 * - Zero raw backticks (`code` -> crisp inline mono pill)
 * - Supports **bold**, *italic*, [links](https://...), bullet/numbered lists, callouts, and fenced code
 */
function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch) {
      const safeHref = sanitizeHttpUrl(linkMatch[2]);
      if (safeHref) {
        return (
          <a
            key={idx}
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-1 underline-offset-2 hover:opacity-80"
            style={{ color: "var(--accent-primary)" }}
          >
            {linkMatch[1]}
          </a>
        );
      }
      return <React.Fragment key={idx}>{linkMatch[1]}</React.Fragment>;
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold" style={{ color: "var(--fg-primary)" }}>
          {renderInline(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md border px-1.5 py-0.5 font-mono text-[0.86em] font-medium"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border-subtle)",
            color: "var(--accent-primary)",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {renderInline(part.slice(1, -1))}
        </em>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function InlineRichText({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

export function MarkdownProse({ content }: { content: string }) {
  const blocks: React.ReactNode[] = [];
  const lines = content.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={`code-${i}`}
          className="my-4 overflow-x-auto rounded-xl border p-4 font-mono text-sm leading-relaxed"
          style={{
            backgroundColor: "var(--bg-code)",
            borderColor: "var(--border-subtle)",
            color: "var(--fg-primary)",
          }}
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.trim().startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <div
          key={`q-${i}`}
          className="my-4 rounded-xl border p-4 text-[15px] leading-relaxed"
          style={{
            backgroundColor: "var(--accent-primary-soft)",
            borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
            color: "var(--fg-primary)",
          }}
        >
          {renderInline(quoteLines.join(" "))}
        </div>
      );
      continue;
    }

    if (line.trim().startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-3 list-disc space-y-2 pl-6 text-[16px] leading-[1.75]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-3 list-decimal space-y-2 pl-6 text-[16px] leading-[1.75]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("> ") &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i]);
      i += 1;
    }
    blocks.push(
      <p key={`p-${i}`} className="my-3 text-[16px] leading-[1.75]">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return (
    <div className="max-w-prose" style={{ color: "var(--fg-secondary)" }}>
      {blocks}
    </div>
  );
}
