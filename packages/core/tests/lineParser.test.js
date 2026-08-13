import { describe, it, expect, vi, beforeEach } from 'vitest';
import lineParser from '../lineParser';

vi.mock('../tokenizer.js', () => ({
    default: vi.fn(() => (
        class {
            tokenize() {
                return {};
            }
        }
    ))  
}))

import Tokenizer from '../tokenizer.js';

describe('lineParser', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        let t = new Tokenizer();
    });

    it('Should call tokenize 3 times if 3 lines starting with numbers', () => {
        const string = '10 hi\n20 my\n30 name';

        lineParser(string);

        expect(t.tokenize).toHaveBeenCalledWith('name');
        expect(t.tokenize).toHaveBeenCalledWith('hi');
        expect(t.tokenize).toHaveBeenCalledWith('my');
        expect(t.tokenize).toHaveBeenCalledTimes(3);
       
    });

    it('should ignore lines without numbers', () => {
        const string = '10 hi\npippo\n20 my\n30 name';

        lineParser(string);

        expect(tokenize).toHaveBeenCalledWith('name');
        expect(tokenize).toHaveBeenCalledWith('hi');
        expect(tokenize).toHaveBeenCalledWith('my');
        expect(tokenize).toHaveBeenCalledTimes(3);
    })

    it('should not consider as address numbers not at the beginning of line', () => {
        const string = '10 hi\n15 ciao 5\n20 my\n30 name';

        lineParser(string);

        expect(tokenize).toHaveBeenCalledWith('name');
        expect(tokenize).toHaveBeenCalledWith('hi');
        expect(tokenize).toHaveBeenCalledWith('my');
        expect(tokenize).toHaveBeenCalledWith('ciao 5')
        expect(tokenize).toHaveBeenCalledTimes(4);
    })
})