import React from 'react';

interface MessageRendererProps {
  content: string;
}

export function MessageRenderer({ content }: MessageRendererProps) {
  // Simple markdown-like rendering without external dependencies
  const renderContent = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactElement[] = [];
    let listItems: string[] = [];
    let listType: 'ul' | 'ol' | null = null;

    const flushList = (index: number) => {
      if (listItems.length > 0 && listType) {
        const ListTag = listType;
        elements.push(
          <ListTag key={`list-${index}`} className="ml-4 space-y-1 my-2">
            {listItems.map((item, i) => (
              <li key={i} className="text-foreground">
                {renderInlineFormatting(item)}
              </li>
            ))}
          </ListTag>
        );
        listItems = [];
        listType = null;
      }
    };

    lines.forEach((line, index) => {
      // Unordered list
      if (line.trim().match(/^[-*]\s+(.+)/)) {
        const match = line.trim().match(/^[-*]\s+(.+)/);
        if (match) {
          if (listType !== 'ul') {
            flushList(index);
            listType = 'ul';
          }
          listItems.push(match[1]);
        }
      }
      // Ordered list
      else if (line.trim().match(/^\d+\.\s+(.+)/)) {
        const match = line.trim().match(/^\d+\.\s+(.+)/);
        if (match) {
          if (listType !== 'ol') {
            flushList(index);
            listType = 'ol';
          }
          listItems.push(match[1]);
        }
      }
      // Regular paragraph
      else {
        flushList(index);
        if (line.trim()) {
          elements.push(
            <p key={`p-${index}`} className="mb-2 last:mb-0">
              {renderInlineFormatting(line)}
            </p>
          );
        }
      }
    });

    flushList(lines.length);
    return elements;
  };

  const renderInlineFormatting = (text: string) => {
    const parts: (string | React.ReactElement)[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      // Bold **text**
      const boldMatch = remaining.match(/^(.*?)\*\*(.+?)\*\*(.*)/);
      if (boldMatch) {
        if (boldMatch[1]) parts.push(boldMatch[1]);
        parts.push(
          <strong key={`bold-${key++}`} className="font-semibold text-jarvis-cyan">
            {boldMatch[2]}
          </strong>
        );
        remaining = boldMatch[3];
        continue;
      }

      // Italic *text*
      const italicMatch = remaining.match(/^(.*?)\*(.+?)\*(.*)/);
      if (italicMatch) {
        if (italicMatch[1]) parts.push(italicMatch[1]);
        parts.push(
          <em key={`italic-${key++}`} className="italic">
            {italicMatch[2]}
          </em>
        );
        remaining = italicMatch[3];
        continue;
      }

      // Code `text`
      const codeMatch = remaining.match(/^(.*?)`(.+?)`(.*)/);
      if (codeMatch) {
        if (codeMatch[1]) parts.push(codeMatch[1]);
        parts.push(
          <code key={`code-${key++}`} className="rounded bg-black/30 px-1 py-0.5 text-jarvis-blue">
            {codeMatch[2]}
          </code>
        );
        remaining = codeMatch[3];
        continue;
      }

      // No more formatting found
      parts.push(remaining);
      break;
    }

    return parts;
  };

  return (
    <div className="prose prose-invert prose-sm max-w-none">
      {renderContent(content)}
    </div>
  );
}
