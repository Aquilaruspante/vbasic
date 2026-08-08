export function output(outputArray) {
    if (outputArray) { // added because undefined value caused test to fail. to review
        for (let outputObject of outputArray) {
            produceOutput(outputObject);
        };
    };
};

export function produceOutput(outputObject) {
    if (outputObject.command === 'print') {
        console.log(outputObject.argument);
    };
};