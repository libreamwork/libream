import React from "react";
import Link from "next/link";

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches markdown links [label](url) or **bold** or `code`
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const label = linkMatch[1].trim();
        const href = linkMatch[2].trim();
        const isExternal = /^https?:\/\//i.test(href);
        nodes.push(
          isExternal ? (
            <a
              key={`link-${match.index}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2563EB] underline decoration-cyan-500/45 underline-offset-4 transition-colors hover:text-[#06B6D4]"
            >
              {label}
            </a>
          ) : (
            <Link
              key={`link-${match.index}`}
              href={href}
              className="font-semibold text-[#2563EB] underline decoration-cyan-500/45 underline-offset-4 transition-colors hover:text-[#06B6D4]"
            >
              {label}
            </Link>
          )
        );
      }
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong
          key={`bold-${match.index}`}
          className="font-semibold text-[#0B1120]"
        >
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`")) {
      nodes.push(
        <code
          key={`code-${match.index}`}
          className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[0.9em] text-[#0B1120]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let paragraphLines: string[] = [];

  function flushParagraph() {
    if (!paragraphLines.length) return;
    const text = paragraphLines.join(" ").trim();
    if (text) {
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          className="text-base leading-8 text-[#475569] sm:text-[1.0625rem]"
        >
          {renderInline(text)}
        </p>
      );
    }
    paragraphLines = [];
  }

  function flushList() {
    if (!listItems.length) return;
    blocks.push(
      <ul
        key={`ul-${blocks.length}`}
        className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6"
      >
        {listItems.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-sm leading-relaxed text-[#0B1120] sm:text-base"
          >
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full libream-gradient" />
            <span>{renderInline(item)}</span>
          </li>
        ))}
      </ul>
    );
    listItems = [];
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push(
        <h2
          key={`h2-${blocks.length}`}
          className="pt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B1120] sm:text-[1.65rem]"
        >
          {line.slice(3).trim()}
        </h2>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push(
        <h3
          key={`h3-${blocks.length}`}
          className="pt-2 font-heading text-xl font-bold text-[#0B1120]"
        >
          {line.slice(4).trim()}
        </h3>
      );
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      flushParagraph();
      listItems.push(line.slice(2).trim());
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return <div className="space-y-5">{blocks}</div>;
}
