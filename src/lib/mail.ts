import { site } from "./data/site";

/** Remove quebras de linha para o texto não virar cabeçalho extra no e-mail. */
export function oneLine(value: string, max = 2000) {
  return value.replace(/[\r\n\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export function composeMailto(subject: string, lines: string[]) {
  const body = encodeURIComponent(lines.map((line) => oneLine(line)).filter(Boolean).join("\n"));
  const topic = encodeURIComponent(oneLine(subject, 180));
  return `mailto:${site.email}?subject=${topic}&body=${body}`;
}
