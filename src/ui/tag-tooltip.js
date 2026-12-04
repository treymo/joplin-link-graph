function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function tagTooltipHtml(tags) {
  return tags
    .map(
      ({ id, title }) =>
        `<div data-tag-id="${escapeHtml(id)}" class="node-hover-tag">${escapeHtml(title)}</div>`
    )
    .join(" ");
}
