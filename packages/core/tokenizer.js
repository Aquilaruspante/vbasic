export default class Tokenizer {
    constructor () {
        this.commands = ['print'];
        this.operators = [
            '+',
            '-',
            '*',
            '/',
            ';',
            ','
        ];

        this.tokens = {};
        this.buffer = '';
        this.stringFlag = false;
        this.numberFlag = false;
    };

    #evaluateFlags(line, i) {
        if (line[i] === '"') {
            if (this.numberFlag) this.numberFlag = false;
            this.stringFlag = !this.stringFlag;
        } else {
            if (typeof parseInt(line[i]) === 'number' && !isNaN(parseInt(line[i]))) {
                if (!this.numberFlag && !this.stringFlag) this.numberFlag = true;
            } else {
                if (!this.numberFlag) this.numberFlag = false;
            };       
        };
    };

    #composeExpression(expression) {
        const composedExpression = { variables: [], operators: [] };
        this.stringFlag = false;
        this.numberFlag = false;
        let expressionBuffer = '';
        let subExpressionBuffer = '';
        let subExpressionCounter = 0;
        
        for (let i = 0; i < expression.length; i++) {
            this.#evaluateFlags(expression, i);

            if (subExpressionCounter === 0) {
                if (!this.stringFlag) {
                    if (this.operators.includes(expression[i])) {
                        if (expressionBuffer.length) composedExpression.variables.push(expressionBuffer);
                        expressionBuffer = '';
                        composedExpression.operators.push(expression[i]);
                    } else if (expression[i] !== '"' && expression[i] !== '(' && expression[i] !== ')') {    
                        expressionBuffer += expression[i];
                    } else if (expression[i] === '"') {
                        if (expressionBuffer.length) composedExpression.variables.push({ value: expressionBuffer, type: 'string' });
                        expressionBuffer = '';
                    } else if (expression[i] === '(') {
                        subExpressionCounter += 1;
                    };
                } else {
                    if (expression[i] !== '"') expressionBuffer += expression[i];
                };
            } else {
                if (expression[i] === '(') {
                    subExpressionCounter += 1;
                };
                if (expression[i] === ')') {
                    subExpressionCounter -= 1;
                };
                subExpressionBuffer += expression[i];
                if (subExpressionCounter === 0) {
                    const subComposedExpression = this.#composeExpression(subExpressionBuffer);
                    subExpressionBuffer = ''
                    const evaluatedExpression = this.#evaluateExpression(this.#orderExpression(subComposedExpression), subComposedExpression.variables);
                    composedExpression.variables.push(evaluatedExpression);
                };
            };
        };

        if (expressionBuffer.length) composedExpression.variables.push(expressionBuffer);

        expressionBuffer = '';
        return composedExpression;
    };

    #orderExpression(expression) {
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

        for (let i = 0; i < operators.length; i++) {
            if (operators[i] === ';' || operators[i] === ',') {
                order.push({ operator: operators[i], index: i});
            };
        };

        return order;
    };


    #evaluateExpression(order, variables) {
        if (order.length) {
            const firstOperator = order[0];

            let firstVariable;
            let secondVariable;

            if (variables[firstOperator.index].type !== 'string') {
                firstVariable = parseFloat(variables[firstOperator.index]);
                secondVariable = parseFloat(variables[firstOperator.index + 1]);
            } else {
                firstVariable = { value: variables[firstOperator.index].value, type: 'string' };
                secondVariable = { value: variables[firstOperator.index + 1].value, type: 'string' };
            }
            

            let expression;

            if (firstVariable.type === 'string' && secondVariable.type === 'string') {
                if (firstOperator.operator === '+' || firstOperator.operator === ';') {
                    expression = {
                        value: firstVariable.value + secondVariable.value,
                        type: 'string'
                    };
                } else if (firstOperator.operator === ',') {
                    expression = {
                        value: firstVariable.value + '    ' + secondVariable.value,
                        type: 'string'
                    };
                };
            } else {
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
            }

            

            const newOrder = order.toSpliced(0, 1);
            newOrder.forEach(operator => {
                if (operator.index > firstOperator.index) operator.index -=1;
            })
            const newVariables = variables.toSpliced(firstOperator.index, 2, expression);

            if (newOrder.length)  {
                return this.#evaluateExpression(newOrder, newVariables);
            } else {
                return expression.type === 'string' ? expression.value : expression;
            };
        } else {
            if (variables[0].type !== 'string') {
                return parseFloat(variables[0]);
            } else {
                return variables[0].value;
            };
        };
    };

    tokenize(line) {
        for (let i = 0; i < line.length; i++) {
            this.#evaluateFlags(line, i);
            if (line[i] !== ' ') {
                this.buffer += line[i];
            } else {
                if (this.stringFlag && line[i] === ' ') this.buffer += line[i];
            };

            if (!this.stringFlag && !this.numberFlag) {
                if(this.commands.includes(this.buffer)) {
                    this.tokens.command = this.buffer;
                    this.buffer = '';
                };
            }
        };

        let evaluatedExpression;

        const composedExpression = this.#composeExpression(this.buffer);
        evaluatedExpression = this.#evaluateExpression(this.#orderExpression(composedExpression), composedExpression.variables);           

        const evaluatedTokens = { ...this.tokens, expression: evaluatedExpression };
        return evaluatedTokens;
    };
        
};







sdfsdf



