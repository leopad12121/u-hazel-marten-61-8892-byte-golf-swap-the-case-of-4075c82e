import {readdirSync,readFileSync,writeFileSync} from "node:fs";
const file=readdirSync("/input").find(n=>n.endsWith(".in"));
const data=readFileSync("/input/"+file);
const out=Buffer.from(data.map(b=>b>64&&b<91?b+32:b>96&&b<123?b-32:b));
writeFileSync("/output/"+file.slice(0,-3)+".out",out);
