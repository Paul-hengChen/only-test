import { readFile } from "node:fs/promises";
import { buffer } from "node:stream/consumers";
import { parseCsv } from "./csv.mjs";
import { checkAlignments, renderTable } from "./table.mjs";

const USAGE =
  "usage: node src/table-cli.mjs <file> [--align <list>] [--columns <list>] [--delimiter <char>] [--sort <[-]column>] [--max-width <n>]";
const OPTIONS = new Set(["--align", "--columns", "--delimiter", "--sort", "--max-width"]);

class Refusal extends Error {
  constructor(status, ...lines) {
    super(lines.join("\n"));
    this.status = status;
  }
}

function parseArguments(args) {
  const files = [];
  const values = new Map();
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "-" || !arg.startsWith("-")) {
      files.push(arg);
      continue;
    }
    if (!OPTIONS.has(arg)) {
      throw new Refusal(2, `error: unknown option: ${arg}`, USAGE);
    }
    index += 1;
    if (index === args.length) {
      throw new Refusal(2, `error: missing value for ${arg}`, USAGE);
    }
    values.set(arg, args[index]);
  }
  if (files.length !== 1) {
    throw new Refusal(2, USAGE);
  }
  return { file: files[0], values };
}

function refuseErrors(action) {
  try {
    return action();
  } catch (error) {
    throw new Refusal(1, `error: ${error.message}`);
  }
}

function readDelimiter(value) {
  if (value !== undefined && (Array.from(value).length !== 1 || /["\n\r]/.test(value))) {
    throw new Refusal(
      1,
      `error: delimiter must be a single character other than a quote or line break: ${value}`,
    );
  }
  return value;
}

function readMaxWidth(value) {
  if (value === undefined) {
    return undefined;
  }
  if (!/^\d+$/.test(value) || Number(value) === 0) {
    throw new Refusal(1, `error: max width must be a positive integer: ${value}`);
  }
  return Number(value);
}

function readOptions(values) {
  const delimiter = readDelimiter(values.get("--delimiter"));
  const maxWidth = readMaxWidth(values.get("--max-width"));
  const align = values.get("--align")?.split(",");
  if (align) {
    refuseErrors(() => checkAlignments(align));
  }
  const columns = values.get("--columns")?.split(",");
  return { delimiter, maxWidth, align, columns, sort: values.get("--sort") };
}

async function readInput(file) {
  try {
    const bytes = await (file === "-" ? buffer(process.stdin) : readFile(file));
    return bytes.toString("utf8");
  } catch {
    throw new Refusal(2, `error: cannot read ${file}`);
  }
}

async function run(args) {
  const { file, values } = parseArguments(args);
  const { delimiter, ...tableOptions } = readOptions(values);
  const text = await readInput(file);
  return refuseErrors(() => renderTable(parseCsv(text, { delimiter }), tableOptions));
}

try {
  process.stdout.write(await run(process.argv.slice(2)));
} catch (error) {
  if (!(error instanceof Refusal)) {
    throw error;
  }
  process.stderr.write(`${error.message}\n`);
  process.exitCode = error.status;
}
