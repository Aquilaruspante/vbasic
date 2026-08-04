import { readFileSync } from 'node:fs';

export default function parseFileName(fileName) {
    const extension = fileName.split('.')[1];
    
    if (extension !== 'vbas') { 
        return false;
    } else {
        return true;
    };
};
