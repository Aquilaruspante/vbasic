import { describe, it, expect, vi, beforeEach } from "vitest";
import { callFileNameParser, main } from '../main.js';

vi.mock('../fileNameParser.js', () => ({
    default: vi.fn((filename) => {})
}));

import fileNameParser from "../fileNameParser.js";

vi.mock('node:fs', async (importOriginal) => {
    return {
        ...await importOriginal,
        readFileSync: vi.fn()
    };
});

import { readFileSync } from 'node:fs';

vi.mock('vbasic-core', () => ({
    default: vi.fn()
}));

import lineParser from "vbasic-core";

vi.mock('../output.js', () => ({
    default: vi.fn()
}));

import output from "../output.js";

describe('callFileNamePArser function', () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it('Should call output when fileNameParser true', () => {
        readFileSync.mockReturnValue('hello world');
        fileNameParser.mockReturnValue(true);

        const result = callFileNameParser('file.vbas');
        expect(output).toHaveBeenCalled();
    });

    it('Should throw "file with wrong extension when fileNameParser false', () => {
        fileNameParser.mockReturnValue(false);

        expect(() => callFileNameParser('file.txt')).toThrow('File with wrong extension!');
    })
});

describe('main function', () => {
    it('Should throw with "vbasic requires filepath as argument!" if no argument', () => {
        const filename = undefined;
        expect(() => main(filename)).toThrow('vbasic requires filepath as argument!');
    })
})