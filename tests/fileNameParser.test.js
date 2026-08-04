import { describe, it, expect } from "vitest";
import parseFileName from '../src/utils/fileNameParser.js';

describe('fileParser', () => {
    it("Should be falsy if file extension different than .vbas", () => {
        let fileName = 'file.txt';
        expect(parseFileName(fileName)).toBeFalsy();

        fileName = 'file.doc';
        expect(parseFileName(fileName)).toBeFalsy();
    });

    it('Should be true if file extension is .vbas', () => {
        const fileName = 'file.vbas';
        expect(parseFileName(fileName)).toBeTruthy();
    })
})