import { describe, it, expect } from 'vitest';
import fileNameParser from '../fileNameParser.js';

describe('fileNameParser', () => {
    it('Should return false when extension not equal to ".vbas"', () => {
        const filename = 'file.txt';
        expect(fileNameParser(filename)).toBeFalsy();
    });

    it ('Should return true when extension equal to ".vbas"', () => {
        const filename = 'file.vbas';
        expect(fileNameParser(filename)).toBeTruthy();
    });
});