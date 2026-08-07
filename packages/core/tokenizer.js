export default function tokenize(line) {
    const tokens = {}

    const trimmedLine = line.trim();
    if (trimmedLine.toLowerCase().startsWith('print')) {
        tokens.command = 'print';
        tokens.argument = trimmedLine.split(' ')[1];
    }

    return tokens;
}