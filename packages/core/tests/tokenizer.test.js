import Tokenizer from "../tokenizer";
import { describe, it, expect, beforeEach } from 'vitest';

describe('tokenize method', () => {
    let t;

    beforeEach(() => {
        t = new Tokenizer();
    });

    it('Should print number 5 when line is "print 5"', () => {
        const line = 'print 5';
        
        const tokens = t.tokenize(line);
        
        expect(tokens).toEqual({ command: 'print', expression: 5});
    });

    it('Should print 8 when line is "print 4 + 4"', () => {
        const line = 'print 4 + 4';

        const tokens = t.tokenize(line);
        expect(tokens).toEqual({ command: 'print', expression: 8});
    });

    it('Should print 14 when line i "print 4 + 5 * 4 / 2"', () => {
        const line = "print 4 + 5 * 4 / 2";
        const spaceLessLine = "print4+5*4/2";

        const t = new Tokenizer();
        const t2 = new Tokenizer();

        const tokens = t.tokenize(line);
        const spaceLessTokens = t2.tokenize(spaceLessLine);

        expect(tokens).toEqual({ command: 'print', expression: 14 });
        expect(spaceLessTokens).toEqual({ command: 'print', expression: 14});
    });
});
