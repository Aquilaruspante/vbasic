import { describe, it, expect, vi, beforeEach } from 'vitest';
import lineParser from '../lineParser';

vi.mock('../tokenizer.js', () => ({
    default: vi.fn(
        class {
            tokenize= vi.fn((line) => {} )
        }
    )
}));

import Tokenizer from '../tokenizer.js';
let instances;

describe('lineParser', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        instances = Tokenizer.mock.instances;
    });

    it('Should call tokenize 3 times if 3 lines starting with numbers', () => {
        const string = '10 hi\n20 my\n30 name';

        lineParser(string);

        expect(instances).toHaveLength(3);
        expect(instances[2].tokenize).toHaveBeenCalledWith('name');
        expect(instances[0].tokenize).toHaveBeenCalledWith('hi');
        expect(instances[1].tokenize).toHaveBeenCalledWith('my');
    });

    it('should ignore lines without numbers', () => {
        const string = '10 hi\npippo\n20 my\n30 name';

        lineParser(string);

        expect(instances).toHaveLength(3);
        expect(instances[2].tokenize).toHaveBeenCalledWith('name');
        expect(instances[0].tokenize).toHaveBeenCalledWith('hi');
        expect(instances[1].tokenize).toHaveBeenCalledWith('my');
    })

    it('should not consider as address numbers not at the beginning of line', () => {
        const string = '10 hi\n15 ciao 5\n20 my\n30 name';

        lineParser(string);

        expect(instances).toHaveLength(4);
        expect(instances[3].tokenize).toHaveBeenCalledWith('name');
        expect(instances[0].tokenize).toHaveBeenCalledWith('hi');
        expect(instances[2].tokenize).toHaveBeenCalledWith('my');
        expect(instances[1].tokenize).toHaveBeenCalledWith('ciao 5')
    })
})