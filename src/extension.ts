import * as vscode from 'vscode';

// Documentation for built-in functions
interface FunctionDoc {
    signature: string;
    description: string;
    parameters?: { name: string; description: string }[];
    returns?: string;
    module?: string;
}

const functionDocs: { [key: string]: FunctionDoc } = {
    // I/O Functions
    'print': {
        signature: 'print(...values)',
        description: 'Prints values to the console',
        parameters: [
            { name: 'values', description: 'One or more values to print' }
        ],
        returns: 'void'
    },
    'logInfo': {
        signature: 'logInfo(message)',
        description: 'Logs an informational message',
        parameters: [
            { name: 'message', description: 'The message to log' }
        ],
        returns: 'void'
    },
    'log': {
        signature: 'log(message)',
        description: 'Logs a message',
        parameters: [
            { name: 'message', description: 'The message to log' }
        ],
        returns: 'void'
    },
    '__dprint': {
        signature: '__dprint(value)',
        description: 'Debug print function for testing',
        parameters: [
            { name: 'value', description: 'The value to print for debugging' }
        ],
        returns: 'void'
    },

    // ECS Functions
    'getEntity': {
        signature: 'getEntity(entityId)',
        description: 'Retrieves an entity by its ID',
        parameters: [
            { name: 'entityId', description: 'The ID of the entity to retrieve' }
        ],
        returns: 'Entity',
        module: 'ecs'
    },
    'createTexture': {
        signature: 'createTexture(textureName, width, height)',
        description: 'Creates a new texture entity',
        parameters: [
            { name: 'textureName', description: 'Name of the texture to create' },
            { name: 'width', description: 'Width of the texture' },
            { name: 'height', description: 'Height of the texture' }
        ],
        returns: 'Entity',
        module: 'texture'
    },
    'attachComp': {
        signature: 'attachComp(entity, componentName, ...properties)',
        description: 'Attaches a component to an entity with optional properties',
        parameters: [
            { name: 'entity', description: 'The entity to attach the component to' },
            { name: 'componentName', description: 'Name of the component to attach' },
            { name: 'properties', description: 'Key-value pairs for component properties' }
        ],
        returns: 'void',
        module: 'ecs'
    },
    'sendEvent': {
        signature: 'sendEvent(eventName, ...properties)',
        description: 'Sends an event with optional properties',
        parameters: [
            { name: 'eventName', description: 'Name of the event to send' },
            { name: 'properties', description: 'Key-value pairs for event data' }
        ],
        returns: 'void',
        module: 'ecs'
    },

    // Math Functions
    'sin': {
        signature: 'sin(angle)',
        description: 'Returns the sine of an angle (in radians)',
        parameters: [
            { name: 'angle', description: 'Angle in radians' }
        ],
        returns: 'number',
        module: 'math'
    },
    'cos': {
        signature: 'cos(angle)',
        description: 'Returns the cosine of an angle (in radians)',
        parameters: [
            { name: 'angle', description: 'Angle in radians' }
        ],
        returns: 'number',
        module: 'math'
    },
    'tan': {
        signature: 'tan(angle)',
        description: 'Returns the tangent of an angle (in radians)',
        parameters: [
            { name: 'angle', description: 'Angle in radians' }
        ],
        returns: 'number',
        module: 'math'
    },
    'sqrt': {
        signature: 'sqrt(value)',
        description: 'Returns the square root of a number',
        parameters: [
            { name: 'value', description: 'The number to find the square root of' }
        ],
        returns: 'number',
        module: 'math'
    },
    'abs': {
        signature: 'abs(value)',
        description: 'Returns the absolute value of a number',
        parameters: [
            { name: 'value', description: 'The number' }
        ],
        returns: 'number',
        module: 'math'
    },
    'floor': {
        signature: 'floor(value)',
        description: 'Returns the largest integer less than or equal to a number',
        parameters: [
            { name: 'value', description: 'The number to round down' }
        ],
        returns: 'number',
        module: 'math'
    },
    'ceil': {
        signature: 'ceil(value)',
        description: 'Returns the smallest integer greater than or equal to a number',
        parameters: [
            { name: 'value', description: 'The number to round up' }
        ],
        returns: 'number',
        module: 'math'
    },
    'round': {
        signature: 'round(value)',
        description: 'Returns the value rounded to the nearest integer',
        parameters: [
            { name: 'value', description: 'The number to round' }
        ],
        returns: 'number',
        module: 'math'
    },
    'min': {
        signature: 'min(a, b)',
        description: 'Returns the smaller of two numbers',
        parameters: [
            { name: 'a', description: 'First number' },
            { name: 'b', description: 'Second number' }
        ],
        returns: 'number',
        module: 'math'
    },
    'max': {
        signature: 'max(a, b)',
        description: 'Returns the larger of two numbers',
        parameters: [
            { name: 'a', description: 'First number' },
            { name: 'b', description: 'Second number' }
        ],
        returns: 'number',
        module: 'math'
    },
    'pow': {
        signature: 'pow(base, exponent)',
        description: 'Returns base raised to the power of exponent',
        parameters: [
            { name: 'base', description: 'The base number' },
            { name: 'exponent', description: 'The exponent' }
        ],
        returns: 'number',
        module: 'math'
    },

    // String Functions
    'toString': {
        signature: 'toString(value)',
        description: 'Converts a value to a string',
        parameters: [
            { name: 'value', description: 'The value to convert' }
        ],
        returns: 'string',
        module: 'string'
    },
    'toInt': {
        signature: 'toInt(value)',
        description: 'Converts a value to an integer',
        parameters: [
            { name: 'value', description: 'The value to convert' }
        ],
        returns: 'number',
        module: 'string'
    },
    'toFloat': {
        signature: 'toFloat(value)',
        description: 'Converts a value to a floating-point number',
        parameters: [
            { name: 'value', description: 'The value to convert' }
        ],
        returns: 'number',
        module: 'string'
    },

    // Random Functions
    'random': {
        signature: 'random()',
        description: 'Returns a random number between 0 and 1',
        returns: 'number',
        module: 'random'
    },
    'seed': {
        signature: 'seed(value)',
        description: 'Sets the random number generator seed',
        parameters: [
            { name: 'value', description: 'The seed value' }
        ],
        returns: 'void',
        module: 'random'
    }
};

// Track imported modules in each document
const documentImports = new Map<string, Set<string>>();

// Parse imports from a document
function parseImports(document: vscode.TextDocument): Set<string> {
    const imports = new Set<string>();
    const text = document.getText();
    const importRegex = /import\s+"([^"]+)"/g;

    let match;
    while ((match = importRegex.exec(text)) !== null) {
        imports.add(match[1]);
    }

    return imports;
}

// Update imports when document changes
function updateImports(document: vscode.TextDocument) {
    if (document.languageId === 'columba') {
        const imports = parseImports(document);
        documentImports.set(document.uri.toString(), imports);
    }
}

export function activate(context: vscode.ExtensionContext) {
    console.log('Columba language extension is now active');

    // Update imports for all open documents
    vscode.workspace.textDocuments.forEach(updateImports);

    // Listen for document changes
    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(event => {
            updateImports(event.document);
        })
    );

    context.subscriptions.push(
        vscode.workspace.onDidOpenTextDocument(updateImports)
    );

    // Completion provider for built-in functions
    const completionProvider = vscode.languages.registerCompletionItemProvider(
        'columba',
        {
            provideCompletionItems(document: vscode.TextDocument, position: vscode.Position) {
                const imports = documentImports.get(document.uri.toString()) || new Set();
                const completions: vscode.CompletionItem[] = [];

                // Add all function completions
                for (const [name, doc] of Object.entries(functionDocs)) {
                    // If function requires a module, only show if that module is imported
                    // If no module specified, always show (built-in)
                    if (!doc.module || imports.has(doc.module)) {
                        const item = new vscode.CompletionItem(name, vscode.CompletionItemKind.Function);
                        item.detail = doc.signature;
                        item.documentation = new vscode.MarkdownString(doc.description);

                        if (doc.module) {
                            item.documentation.appendMarkdown(`\n\n**Module:** \`${doc.module}\``);
                        }

                        if (doc.parameters && doc.parameters.length > 0) {
                            item.documentation.appendMarkdown('\n\n**Parameters:**\n');
                            doc.parameters.forEach(param => {
                                item.documentation!.appendMarkdown(`- \`${param.name}\`: ${param.description}\n`);
                            });
                        }

                        if (doc.returns) {
                            item.documentation.appendMarkdown(`\n**Returns:** \`${doc.returns}\``);
                        }

                        completions.push(item);
                    }
                }

                // Add keywords
                const keywords = ['if', 'else', 'for', 'while', 'var', 'fun', 'class', 'return', 'break', 'continue', 'import', 'this'];
                keywords.forEach(keyword => {
                    const item = new vscode.CompletionItem(keyword, vscode.CompletionItemKind.Keyword);
                    completions.push(item);
                });

                // Add special variables
                const specialVars = [
                    { name: 'sysData', desc: 'System data storage for persistent values across frames' },
                    { name: 'event', desc: 'Event data passed to event handlers' },
                    { name: 'deltaTime', desc: 'Time elapsed since last frame (in seconds)' }
                ];
                specialVars.forEach(v => {
                    const item = new vscode.CompletionItem(v.name, vscode.CompletionItemKind.Variable);
                    item.documentation = v.desc;
                    completions.push(item);
                });

                return completions;
            }
        }
    );

    // Hover provider for documentation
    const hoverProvider = vscode.languages.registerHoverProvider(
        'columba',
        {
            provideHover(document: vscode.TextDocument, position: vscode.Position) {
                const range = document.getWordRangeAtPosition(position);
                const word = document.getText(range);

                // Check if it's a documented function
                const doc = functionDocs[word];
                if (doc) {
                    const imports = documentImports.get(document.uri.toString()) || new Set();

                    // Only show hover if function is available (no module requirement or module is imported)
                    if (!doc.module || imports.has(doc.module)) {
                        const markdown = new vscode.MarkdownString();
                        markdown.appendCodeblock(doc.signature, 'columba');
                        markdown.appendMarkdown(doc.description);

                        if (doc.module) {
                            markdown.appendMarkdown(`\n\n**Module:** \`${doc.module}\``);
                        }

                        if (doc.parameters && doc.parameters.length > 0) {
                            markdown.appendMarkdown('\n\n**Parameters:**\n');
                            doc.parameters.forEach(param => {
                                markdown.appendMarkdown(`- \`${param.name}\`: ${param.description}\n`);
                            });
                        }

                        if (doc.returns) {
                            markdown.appendMarkdown(`\n**Returns:** \`${doc.returns}\``);
                        }

                        return new vscode.Hover(markdown);
                    }
                }

                // Special variables
                const specialVars: { [key: string]: string } = {
                    'sysData': 'System data storage for persistent values across frames',
                    'event': 'Event data passed to event handlers',
                    'deltaTime': 'Time elapsed since last frame (in seconds)',
                    'this': 'Reference to the current instance',
                    'PI': 'Mathematical constant π (3.14159...)'
                };

                if (word in specialVars) {
                    const markdown = new vscode.MarkdownString();
                    markdown.appendCodeblock(word, 'columba');
                    markdown.appendMarkdown(specialVars[word]);
                    return new vscode.Hover(markdown);
                }

                return null;
            }
        }
    );

    context.subscriptions.push(completionProvider, hoverProvider);
}

export function deactivate() {}