"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeWindowProps {
  filename?: string;
  language?: string;
  code: string;
  className?: string;
  badge?: string;
}

export function CodeWindow({
  filename = "system.ts",
  language = "typescript",
  code,
  className = "",
  badge,
}: CodeWindowProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.trim().split("\n");

  return (
    <div
      className={`rounded-xl border border-white/10 bg-[#0c0c0c]/90 backdrop-blur-md overflow-hidden text-xs font-mono shadow-2xl transition-all duration-300 hover:border-white/20 ${className}`}
    >
      {/* Window Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#141414]/90 border-b border-white/5 select-none">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
          <span className="ml-2 text-[11px] text-[#969696] flex items-center gap-1.5 font-medium">
            <Terminal className="w-3 h-3 text-[#c7ff35]" />
            {filename}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {badge && (
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-[#c7ff35]/10 text-[#c7ff35] border border-[#c7ff35]/20">
              {badge}
            </span>
          )}
          <span className="text-[10px] uppercase tracking-wider text-[#666666]">
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-white/10 text-[#969696] hover:text-[#f2f0ea] transition-colors"
            title="Copy code"
            data-cursor="pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#c7ff35]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div className="p-4 overflow-x-auto text-[12px] leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                <td className="pr-4 text-right text-[#444444] select-none w-8 align-top text-[11px]">
                  {idx + 1}
                </td>
                <td className="text-[#d8d8d8] font-mono whitespace-pre font-light">
                  {formatCodeLine(line)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function formatCodeLine(line: string) {
  // Simple syntax colorizer for comments, keywords, strings, types
  if (line.trim().startsWith("//") || line.trim().startsWith("#") || line.trim().startsWith("/*") || line.trim().startsWith("*")) {
    return <span className="text-[#6272a4] italic">{line}</span>;
  }

  // Keywords replacement
  const keywords = ["const", "let", "var", "function", "async", "await", "return", "export", "import", "from", "class", "interface", "type", "def", "if", "for", "in", "SELECT", "FROM", "WHERE", "INNER JOIN", "GROUP BY", "ORDER BY", "AS"];
  const types = ["string", "number", "boolean", "Promise", "any", "void", "SyncQueueManager"];

  // Quick token parser
  const parts = line.split(/(\s+|[(),={}:;.`"'[\]])/);
  return (
    <>
      {parts.map((part, i) => {
        if (keywords.includes(part)) {
          return <span key={i} className="text-[#c7ff35] font-semibold">{part}</span>;
        }
        if (types.includes(part)) {
          return <span key={i} className="text-[#6c8cff] font-medium">{part}</span>;
        }
        if (part.startsWith('"') || part.startsWith("'") || part.startsWith('`')) {
          return <span key={i} className="text-[#f1fa8c]">{part}</span>;
        }
        if (/^\d+$/.test(part)) {
          return <span key={i} className="text-[#bd93f9]">{part}</span>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
