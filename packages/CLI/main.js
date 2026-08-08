import fileNameParser from "./fileNameParser.js";
import { readFileSync } from 'node:fs';
import lineParser from "vbasic-core";
import { output, produceOutput } from "./output.js";

export function callFileNameParser(filename) {
    if (fileNameParser(filename)) {
        const fileString = readFileSync(filename, { encoding: 'utf-8' });
        output(lineParser(fileString));
    } else {
        throw new Error('File with wrong extension!');
    };
};

export function main() {
    const filename = process.argv[2];

    if (filename) {
        callFileNameParser(filename);
    } else {
        throw new Error('vbasic requires filepath as argument!');
    };
};

