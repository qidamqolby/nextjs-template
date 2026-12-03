export function acceptsFile(file: File, accept: string): boolean {
  const rules = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  if (!rules.length) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

export function fileKey(file: File): string {
  return JSON.stringify([file.name, file.size, file.type, file.lastModified]);
}

export function mergeFiles(current: File[], incoming: File[]): File[] {
  const keys = new Set(current.map(fileKey));
  const result = [...current];
  for (const file of incoming) {
    const key = fileKey(file);
    if (!keys.has(key)) {
      keys.add(key);
      result.push(file);
    }
  }
  return result;
}
