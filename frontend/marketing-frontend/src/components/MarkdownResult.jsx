function renderInlineMarkdown(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*]+\*)/g);

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("__") && part.endsWith("__")) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

function renderMarkdownBlocks(blocks, keyPrefix) {
  return blocks.map((block, index) => {
    const blockKey = `${keyPrefix}-block-${index}`;

    if (block.type === "heading") {
      const Heading = `h${block.level}`;
      return <Heading key={blockKey}>{renderInlineMarkdown(block.text, blockKey)}</Heading>;
    }
    if (block.type === "list") {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List key={blockKey}>
          {block.items.map((item, itemIndex) => (
            <li key={`${blockKey}-item-${itemIndex}`}>
              {renderInlineMarkdown(item, `${blockKey}-item-${itemIndex}`)}
            </li>
          ))}
        </List>
      );
    }
    if (block.type === "rule") return <hr key={blockKey} />;

    return <p key={blockKey}>{renderInlineMarkdown(block.text, blockKey)}</p>;
  });
}

function parseMarkdown(markdown) {
  const lines = String(markdown || "").replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let paragraph = [];
  let list = null;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    const unorderedMatch = line.match(/^[-+*]\s+(.+)$/);
    const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);

    if (!line) {
      flushParagraph();
      flushList();
      return;
    }
    if (/^(---+|___+|\*\*\*+)$/.test(line)) {
      flushParagraph();
      flushList();
      blocks.push({ type: "rule" });
      return;
    }
    if (headingMatch) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", level: headingMatch[1].length, text: headingMatch[2] });
      return;
    }
    if (unorderedMatch || orderedMatch) {
      flushParagraph();
      const ordered = Boolean(orderedMatch);
      const itemText = (orderedMatch || unorderedMatch)[1];

      if (!list || list.ordered !== ordered) {
        flushList();
        list = { type: "list", ordered, items: [] };
      }
      list.items.push(itemText);
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushParagraph();
  flushList();
  return blocks;
}

function groupMarkdownSections(blocks) {
  const firstHeading = blocks.find((block) => block.type === "heading");
  let mainHeadingLevel = firstHeading?.level ?? null;
  let currentSection = [];
  const sections = [];

  const finishSection = () => {
    if (currentSection.length > 0) {
      sections.push(currentSection);
      currentSection = [];
    }
  };

  blocks.forEach((block) => {
    if (block.type === "heading" && mainHeadingLevel !== null && block.level <= mainHeadingLevel) {
      finishSection();
      mainHeadingLevel = Math.min(mainHeadingLevel, block.level);
    }
    currentSection.push(block);
  });
  finishSection();
  return sections;
}

function MarkdownResult({ content }) {
  const sections = groupMarkdownSections(parseMarkdown(content));

  return (
    <div className="markdown-result-sections">
      {sections.map((section, index) => (
        <article className="markdown-result-section" key={`result-section-${index}`}>
          <div className="markdown-result-content">
            {renderMarkdownBlocks(section, `result-section-${index}`)}
          </div>
        </article>
      ))}
    </div>
  );
}

export default MarkdownResult;
