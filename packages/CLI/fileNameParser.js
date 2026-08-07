export function extractName(filename) {
    if(filename.includes('/')) {
        filename = filename.split('/').slice(-1)[0];
    } 
    return filename;
}

export default function fileNameParser(filename) {
    
    const extension = extractName(filename).split('.')[1];

    return extension === 'vbas' ? true : false;
};