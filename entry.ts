// The entry text and its gate self-check, kept apart from the writer
// in main.ts so the line can be audited without running anything.

// Chosen from 18 candidates by elimination tournament against the judge
// criteria in order: on-subject, funny/wince, specific advice plus
// damage, original angle, punch and rhythm. The quoted advice is
// followed literally, the damage is named, and the punchline is the
// last three words: she married my accountant.
export const ENTRY: string =
  '"Just be yourself," they said, so I brought my tax returns to our first date; she married my accountant.';

// Gate self-check (kit: UTF-8, 1-140 characters, not only whitespace),
// tightened to the brief's shape: exactly one line, no links,
// placeholders or control characters, quoted advice up front.
export function validate(text: string): string[] {
  const problems: string[] = [];
  const chars: number = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 140) problems.push(`length ${chars} outside 1-140`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("not a single line");
  if (/https?:\/\/|www\./i.test(text)) problems.push("contains a link");
  if (/[{}<>]/.test(text)) problems.push("contains a template placeholder");
  if (/[\u0000-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  if (!text.startsWith('"')) problems.push("advice is not quoted up front");
  return problems;
}
