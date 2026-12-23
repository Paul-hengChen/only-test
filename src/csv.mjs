const BYTE_ORDER_MARK = "\uFEFF";

function readQuoted(input, start, startLine) {
  let value = "";
  let from = start + 1;
  for (;;) {
    const quote = input.indexOf('"', from);
    if (quote === -1) {
      const error = new Error(`unclosed quote starting on line ${startLine}`);
      error.line = startLine;
      throw error;
    }
    value += input.slice(from, quote);
    if (input[quote + 1] !== '"') {
      return { value: value.replaceAll("\r\n", "\n"), end: quote + 1 };
    }
    value += '"';
    from = quote + 2;
  }
}

function lineEndLength(input, position) {
  if (input[position] === "\n") {
    return 1;
  }
  return input.startsWith("\r\n", position) ? 2 : 0;
}

export function parseCsv(text, { delimiter = "," } = {}) {
  const input = text.startsWith(BYTE_ORDER_MARK) ? text.slice(1) : text;
  const records = [];
  let record = [];
  let field = "";
  let atFieldStart = true;
  let line = 1;
  let position = 0;

  const endField = () => {
    record.push(field);
    field = "";
    atFieldStart = true;
  };
  const endRecord = () => {
    endField();
    records.push(record);
    record = [];
  };

  while (position < input.length) {
    if (atFieldStart && input[position] === '"') {
      const quoted = readQuoted(input, position, line);
      field = quoted.value;
      position = quoted.end;
      line += quoted.value.split("\n").length - 1;
      atFieldStart = false;
      continue;
    }
    if (input.startsWith(delimiter, position)) {
      endField();
      position += delimiter.length;
      continue;
    }
    const lineEnd = lineEndLength(input, position);
    if (lineEnd > 0) {
      endRecord();
      position += lineEnd;
      line += 1;
      continue;
    }
    field += input[position];
    position += 1;
    atFieldStart = false;
  }

  if (!atFieldStart || record.length > 0) {
    endRecord();
  }
  return records;
}
