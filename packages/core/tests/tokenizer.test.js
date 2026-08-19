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

    it('Should print "hello world" when line is "hello world" or "hello " + "world" or "hello "; "world"', () => {
        const line = 'print "hello world"';
        const plusLine = 'print "hello " + "world"';
        const otherLine = 'print "hello "; "world"';

        const t = new Tokenizer();
        const t2 = new Tokenizer();
        const t3 = new Tokenizer();

        const tokens = t.tokenize(line);
        const plusTokens = t2.tokenize(plusLine);
        const otherLineTokens = t3.tokenize(otherLine);

        expect(tokens).toEqual({ command: 'print', expression: 'hello world' });
        expect(plusTokens).toEqual({ command: 'print', expression: 'hello world' });
        expect(otherLineTokens).toEqual({ command: 'print', expression: 'hello world' });
    });

    it('Should print "hello    world" when line is print "hello","world"', () => {
        const line = 'print "hello", "world"';

        const tokens = t.tokenize(line);

        expect(tokens).toEqual({ command: 'print', expression: 'hello    world'});
    });

    it('Should print 14 when expression (5 + 2) * 2', () => {
        const line = 'print (5 + 2) * 2';

        const tokens = t.tokenize(line);

        expect(tokens).toEqual({ command: 'print', expression: 14 });
    });

    it('Should output 16 when expression (2 + 2) * (1 + 3)', () => {
        const line = 'print (2 + 2) * (1 + 3)';

        const tokens = t.tokenize(line);

        expect(tokens).toEqual({ command: 'print', expression: 16 });
    });

    it('Should output 2 when expression ((2 + 5) * 2) / 7)', () => {
        const line = 'print ((2 + 5) * 2) / 7)';

        const tokens = t.tokenize(line);

        expect(tokens).toEqual({ command: 'print', expression: 2});
    });

    it('Should output 12 when expression (6 / (12 - 10) * 4)', () => {
        const line = 'print (6 / (12 - 10) * 4)';

        const tokens = t.tokenize(line);

        expect(tokens).toEqual({ command: 'print', expression: 12 });
    });
});
