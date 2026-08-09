const tokens = {};
let buffer = '';
let stringFlag = false;
let numberFlag = false;

const commands = ['print'];

const operators = [
    '+',
    '-',
    '*',
    '/' 
];

function evaluateFlags(line, i) {
    if (line[i] === '"') {
        if (numberFlag) numberFlag = false;
        stringFlag = !stringFlag;
    } else {
        if (typeof parseInt(line[i]) === 'number' && !isNaN(parseInt(line[i]))) {
            if (!numberFlag && !stringFlag) numberFlag = true;
        } else {
            if (!numberFlag) numberFlag = false;
        };       
    };
} 


export default function tokenize(line) {
    stringFlag = false;
    numberFlag = false;

    for (let i = 0; i < line.length; i++) {
        evaluateFlags(line, i);
        if (line[i] !== ' ') {
            buffer += line[i];
        } else {
            if (stringFlag && line[i] === ' ') buffer += line[i];
        };

        if (!stringFlag && !numberFlag) {
            if(commands.includes(buffer)) {
                tokens.command = buffer;
                buffer = '';
            };
        }
    };

    let evaluatedExpression;

    
    composeExpression(buffer);
    evaluatedExpression = evaluateExpression(orderExpression(tokens.expression), tokens.expression.variables);           

    const evaluatedTokens = { ...tokens, expression: evaluatedExpression };
    return evaluatedTokens;
};



function composeExpression(expression) {
    tokens.expression = { variables: [], operators: [] };
    stringFlag = false;
    numberFlag = false;
    buffer = '';
    
    for (let i = 0; i < expression.length; i++) {
        evaluateFlags(expression, i);

        if (!stringFlag) {
            if (operators.includes(expression[i])) {
                tokens.expression.variables.push(buffer);
                buffer = '';
                tokens.expression.operators.push(expression[i]);
            } else {
                buffer += expression[i];
            }
        } else {
            if (expression[i] !== '"') buffer += expression[i];
            if (expression[i] === '"') {
                if (buffer.length) tokens.expression.variables.push({ value: buffer, type: 'string' });
                buffer = '';
            };
            evaluateFlags(expression, i);
        };
    };

    if (buffer.length) tokens.expression.variables.push(buffer);

    buffer = '';
};

function orderExpression(expression) {
    const order = [];
    const operators = expression.operators;

    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === '*' || operators[i] === '/') {
            order.push({ operator: operators[i], index: i});
        };
    };

    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === '+' || operators[i] === '-') {
            order.push({ operator: operators[i], index: i});
        };
    };

    return order;
}

function evaluateExpression(order, variables) {
    if (order.length) {
        const firstOperator = order[0];

        let firstVariable;
        let secondVariable;

        if (variables[firstOperator.index].type !== 'string') {
            firstVariable = parseFloat(variables[firstOperator.index]);
            secondVariable = parseFloat(variables[firstOperator.index + 1]);
        } else {
            firstVariable = variables[firstOperator.index].value;
            secondVariable = variables[firstOperator.index + 1].value;
        }
        

        let expression;

        switch(firstOperator.operator) {
            case '*':
                expression = firstVariable * secondVariable;
                break;
            case '/':
                expression = firstVariable / secondVariable;
                break;
            case '+':
                expression = firstVariable + secondVariable;
                break;
            case '-':
                expression = firstVariable - secondVariable;
                break;
        };

        const newOrder = order.toSpliced(0, 1);
        newOrder.forEach(operator => {
            if (operator.index > firstOperator.index) operator.index -=1;
        })
        const newVariables = variables.toSpliced(firstOperator.index, 2, expression);

        if (newOrder.length)  {
            return evaluateExpression(newOrder, newVariables);
        } else {
            return expression;
        };
    } else {
        if (tokens.expression.variables[0].type !== 'string') {
            return parseFloat(tokens.expression.variables[0]);
        } else {
            return tokens.expression.variables[0].value;
        };
    };
};