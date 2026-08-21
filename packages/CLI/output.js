export default function output(outputArray) {
    for (let outputObject of outputArray) {
        const command = outputObject.command;
        const expression = outputObject.expression;

        switch (command) {
            case 'print':
                console.log(expression.value);
                break;
        };
    };
    
};