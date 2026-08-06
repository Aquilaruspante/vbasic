export default function fileNameParser(filename) {
    const extension = filename.split('.')[1];

    return extension === 'vbas' ? true : false;
};