export function wrapTitle(title, maxWidth, measure) {
  if (!title || !(maxWidth > 0)) return [title || ""];
  const [first, ...rest] = title.trim().split(/\s+/);
  const lines = [];
  let line = first;
  for (const word of rest) {
    const candidate = line + " " + word;
    if (measure(candidate) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  lines.push(line);
  return lines;
}
