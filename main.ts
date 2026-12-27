import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const answer = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase()
);

fs.writeFileSync("/output/" + name.slice(0, -2) + "out", answer);
