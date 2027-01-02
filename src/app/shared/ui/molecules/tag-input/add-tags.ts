/** Acrescenta à lista as tags de `text`, separadas por vírgula, sem repetir e até o limite. */
export function addTags(tags: string[], text: string, max: number): string[] {
  const result = [...tags];

  for (const tag of text.split(',').map((part) => part.trim())) {
    const repeated = result.some((other) => other.toLowerCase() === tag.toLowerCase());
    if (tag && !repeated && result.length < max) {
      result.push(tag);
    }
  }

  return result;
}
