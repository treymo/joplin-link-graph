import { describe, expect, it } from "vitest";
import { tagTooltipHtml } from "./tag-tooltip";

describe("tagTooltipHtml", () => {
  // Without escaping, markup in a synced or shared tag's title or id runs
  // script in the plugin webview.
  it.each([
    {
      escaped: "< and > in the title",
      tag: { id: "t1", title: "<img src=x onerror=alert(1)>" },
      html: '<div data-tag-id="t1" class="node-hover-tag">&lt;img src=x onerror=alert(1)&gt;</div>',
    },
    {
      escaped: '" in the id',
      tag: { id: 'x" onmouseover="alert(1)', title: "Tag" },
      html: '<div data-tag-id="x&quot; onmouseover=&quot;alert(1)" class="node-hover-tag">Tag</div>',
    },
    {
      escaped: "& in the title",
      tag: { id: "t1", title: "Tom & Jerry" },
      html: '<div data-tag-id="t1" class="node-hover-tag">Tom &amp; Jerry</div>',
    },
    {
      escaped: "' in the title",
      tag: { id: "t1", title: "O'Brien" },
      html: '<div data-tag-id="t1" class="node-hover-tag">O&#39;Brien</div>',
    },
  ])("escapes $escaped", ({ tag, html }) => {
    expect(tagTooltipHtml([tag])).toBe(html);
  });
});
