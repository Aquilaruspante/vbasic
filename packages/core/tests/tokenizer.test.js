import tokenize from "../tokenizer";
import { describe, it, expect } from 'vitest';

describe('tokenize function', () => {
    it('Should print number 5 when line is "10 print 5"', () => {
        const line = '10 print 5';
        
        const tokens = tokenize(line);
        
        expect(tokens).toEqual({ command: 'print', expression: 5});
    });

    // it('Should print 8 when line is "10 print 4 + 4"', () => {
    //     const line = '10 print 4 + 4';

    //     const tokens = tokenize(line);
    //     expect(tokens).toEqual({ command: 'print', expression: 8});
    // });

    
})
