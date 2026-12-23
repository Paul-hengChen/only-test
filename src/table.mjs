const SEPARATORS = new Map([
  ["left", ":---"],
  ["right", "---:"],
  ["center", ":---:"],
]);
const DECIMAL = /^([+-]?)(?=\.?\d)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i;

export function checkAlignments(align) {
  for (const value of align) {
    if (!SEPARATORS.has(value)) {
      throw new Error(`unknown alignment: ${value}`);
    }
  }
}

function columnIndex(header, name) {
  const index = header.indexOf(name);
  if (index === -1) {
    throw new Error(`unknown column: ${name}`);
  }
  return index;
}

function fillRow(row, index, width) {
  if (row.length > width) {
    throw new Error(`row ${index + 1} has ${row.length} fields, expected ${width}`);
  }
  return [...row, ...Array(width - row.length).fill("")];
}

function parseDecimal(text) {
  const match = DECIMAL.exec(text.trim());
  if (!match) {
    return null;
  }
  const [, sign, whole, fraction = "", exponent = "0"] = match;
  const digits = (whole + fraction).replace(/^0+/, "");
  if (digits === "") {
    return { sign: 0, magnitude: 0, digits };
  }
  return {
    sign: sign === "-" ? -1 : 1,
    magnitude: digits.length - fraction.length + Number(exponent),
    digits: digits.replace(/0+$/, ""),
  };
}

function compareText(a, b) {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}

function compareDecimals(a, b) {
  if (a.sign !== b.sign) {
    return a.sign - b.sign;
  }
  return a.sign * (a.magnitude - b.magnitude || compareText(a.digits, b.digits));
}

function compareKeys(a, b) {
  if (a.number && b.number) {
    return compareDecimals(a.number, b.number);
  }
  if (a.number || b.number) {
    return a.number ? -1 : 1;
  }
  return compareText(a.text, b.text);
}

function sortRows(rows, header, sort) {
  const descending = sort.startsWith("-");
  const index = columnIndex(header, descending ? sort.slice(1) : sort);
  const direction = descending ? -1 : 1;
  return rows
    .map((row) => ({ row, key: { text: row[index], number: parseDecimal(row[index]) } }))
    .sort((a, b) => direction * compareKeys(a.key, b.key))
    .map(({ row }) => row);
}

function cutText(text, maxWidth) {
  if (maxWidth === undefined || text.length <= maxWidth) {
    return text;
  }
  const characters = Array.from(text);
  if (characters.length <= maxWidth) {
    return text;
  }
  return `${characters.slice(0, maxWidth - 1).join("")}…`;
}

function formatCell(text, maxWidth) {
  return cutText(text, maxWidth)
    .replaceAll("|", "\\|")
    .replace(/\r\n|\n|\r/g, "<br>");
}

function formatLine(cells) {
  return `| ${cells.join(" | ")} |\n`;
}

export function renderTable(rows, { align = [], columns, sort, maxWidth } = {}) {
  const header = rows[0] ?? [];
  const filled = rows.map((row, index) => fillRow(row, index, header.length));
  const indexes = columns
    ? columns.map((name) => columnIndex(header, name))
    : header.map((_, index) => index);
  checkAlignments(align);
  if (align.length > indexes.length) {
    throw new Error(`too many alignments: ${align.length} for ${indexes.length} columns`);
  }
  const data = filled.slice(1);
  const sorted = sort === undefined ? data : sortRows(data, header, sort);
  if (rows.length === 0) {
    return "";
  }

  const renderRow = (row) => formatLine(indexes.map((index) => formatCell(row[index], maxWidth)));
  const separator = formatLine(indexes.map((_, index) => SEPARATORS.get(align[index]) ?? "---"));
  return renderRow(header) + separator + sorted.map(renderRow).join("");
}
