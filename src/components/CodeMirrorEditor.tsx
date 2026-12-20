"use client";

import { useEffect, useRef } from "react";
import { EditorState } from "@codemirror/state";
import {
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { sql } from "@codemirror/lang-sql";

export type EditorLanguage = "javascript" | "html" | "css" | "sql" | "code";

const stackCraftHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: "var(--accent-primary)", fontWeight: "600" },
  { tag: [tags.string, tags.special(tags.string)], color: "var(--status-success)" },
  { tag: [tags.number, tags.bool, tags.null], color: "var(--status-warning)" },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: "var(--fg-muted)", fontStyle: "italic" },
  { tag: [tags.function(tags.variableName), tags.propertyName], color: "var(--status-info)" },
  { tag: [tags.tagName, tags.typeName], color: "var(--accent-primary)", fontWeight: "600" },
  { tag: tags.attributeName, color: "var(--status-warning)" },
]);

function getLanguageExtension(lang: EditorLanguage) {
  switch (lang) {
    case "html":
      return html();
    case "css":
      return css();
    case "sql":
      return sql();
    case "javascript":
    case "code":
    default:
      return javascript({ typescript: true, jsx: true });
  }
}

export function CodeMirrorEditor({
  value,
  onChange,
  language = "javascript",
  onRun,
  minHeight = "220px",
  ariaLabel = "Editor kode interaktif",
}: {
  value: string;
  onChange: (next: string) => void;
  language?: EditorLanguage;
  onRun?: () => void;
  minHeight?: string;
  ariaLabel?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);

  onChangeRef.current = onChange;
  onRunRef.current = onRun;

  useEffect(() => {
    if (!hostRef.current) return;

    const runShortcut = keymap.of([
      {
        key: "Mod-Enter",
        run: () => {
          onRunRef.current?.();
          return true;
        },
      },
    ]);

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        history(),
        runShortcut,
        keymap.of([...defaultKeymap, ...historyKeymap]),
        getLanguageExtension(language),
        syntaxHighlighting(stackCraftHighlight),
        EditorView.contentAttributes.of({ "aria-label": ariaLabel }),
        EditorView.theme({
          "&": {
            minHeight,
            fontSize: "14px",
            lineHeight: "1.6",
          },
          ".cm-scroller": {
            overflow: "auto",
            paddingTop: "8px",
            paddingBottom: "8px",
          },
          ".cm-content": {
            paddingRight: "14px",
          },
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: hostRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Rebuild editor cleanly when language switches
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // Sync external resets (e.g. clicking Reset Starter Code or switching tabs)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  return (
    <div
      ref={hostRef}
      className="w-full overflow-hidden"
      style={{ backgroundColor: "var(--bg-code)" }}
    />
  );
}
