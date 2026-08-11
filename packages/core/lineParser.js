import Tokenizer from './tokenizer.js';

export default function lineParser(text) {
    const output = [];
    const programObject = {};

    const lines = text.split('\n');
    
    for (let line of lines) {
        const lineAddressString = line.split(' ')[0];
        const lineAddress = parseInt(lineAddressString);
        if (typeof lineAddress === 'number' && !(isNaN(lineAddress))) {
            programObject[lineAddress] = line.slice(lineAddressString.length + 1);
        };
    };

    for (let line of Object.values(programObject)) {
        const t = new Tokenizer();
        output.push(t.tokenize(line));
    };

    return output;
};