export function output(outputArray) {
    for (let outputObject of outputArray) {
        produceOutput(outputObject);
    };
};

export function produceOutput(outputObject) {
    if (outputObject.command === 'print') {
        console.log(outputObject.argument);
    };
};