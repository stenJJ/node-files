const fs = require("fs");
const axios = require("axios");

function readFile(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }

    handleOutput(data);
  });
}

async function readUrl(url) {
  try {
    const response = await axios.get(url);
    handleOutput(response.data);
  } catch (err) {
    console.error(`Error fetching ${url}:`);
    console.error(`  ${err}`);
    process.exit(1);
  }
}

function writeToFile(filename, data) {
  fs.writeFile(filename, data, "utf8", (err) => {
    if (err) {
      console.error(`Couldn't write ${filename}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }
  });
}

function handleOutput(data) {
  if (outFile) {
    writeToFile(outFile, data);
  } else {
    console.log(data);
  }
}

function isUrl(source) {
  return source.startsWith("http://") || source.startsWith("https://");
}

let outFile;
let source;

if (process.argv[2] === "--out") {
  outFile = process.argv[3];
  source = process.argv[4];
} else {
  source = process.argv[2];
}

if (isUrl(source)) {
  readUrl(source);
} else {
  readFile(source);
}