# How the Columba VSCode Extension Works

This document explains the architecture and components of the Columba language extension for Visual Studio Code.

## Overview

A VSCode language extension consists of several key components that work together to provide syntax highlighting, autocomplete, hover tooltips, and other language features. This extension is built using:

1. **Declarative Configuration** (JSON files) - For basic language features
2. **TypeScript Code** (extension.ts) - For advanced features like IntelliSense

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      VSCode Extension                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │  package.json    │───────> │  VSCode Engine   │          │
│  │  (Manifest)      │         │  Registers ext   │          │
│  └──────────────────┘         └──────────────────┘          │
│                                                             │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │  Grammar File    │────────>│ TextMate Engine  │          │
│  │ (.tmLanguage)    │         │ Syntax Highlight │          │
│  └──────────────────┘         └──────────────────┘          │
│                                                             │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │  Language Config │────────>│  Editor Behavior │          │
│  │     (.json)      │         │  Auto-close, etc │          │
│  └──────────────────┘         └──────────────────┘          │
│                                                             │
│  ┌──────────────────┐         ┌──────────────────┐          │
│  │  extension.ts    │────────>│  Language Server │          │
│  │  (TypeScript)    │         │  IntelliSense    │          │
│  └──────────────────┘         └──────────────────┘          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. package.json (Extension Manifest)

**Purpose**: Tells VSCode about your extension and what it provides.

**Key sections**:

```json
{
    "name": "columba-language",              // Extension ID
    "displayName": "Columba Language Support", // User-visible name
    "engines": {
        "vscode": "^1.60.0"                  // Minimum VSCode version
    },
    "contributes": {
        "languages": [                        // Languages this extension provides
            {
                "id": "columba",              // Language ID (used internally)
                "extensions": [".pg"],        // File extensions to activate
                "configuration": "./language-configuration.json"
            }
        ],
        "grammars": [                         // Syntax highlighting rules
            {
                "language": "columba",
                "scopeName": "source.columba",
                "path": "./syntaxes/columba.tmLanguage.json"
            }
        ]
    },
    "main": "./out/extension.js"             // Entry point (compiled TypeScript)
}
```

**How it works**:
- VSCode reads this file when the extension loads
- When you open a `.pg` file, VSCode sees the `extensions` field and activates this extension
- It loads the grammar and language configuration files specified

---

### 2. language-configuration.json

**Purpose**: Defines basic editor behavior for your language.

**What it controls**:

```json
{
    "comments": {
        "lineComment": "//",                  // Ctrl+/ toggles these
        "blockComment": ["/*", "*/"]
    },
    "brackets": [
        ["{", "}"],                           // Bracket matching pairs
        ["[", "]"],
        ["(", ")"]
    ],
    "autoClosingPairs": [                     // Auto-close when typing
        { "open": "{", "close": "}" },
        { "open": "\"", "close": "\"", "notIn": ["string"] }
    ],
    "surroundingPairs": [                     // When selecting and typing
        ["\"", "\""]
    ],
    "folding": {                              // Code folding regions
        "markers": {
            "start": "^\\s*//\\s*#?region\\b",
            "end": "^\\s*//\\s*#?endregion\\b"
        }
    },
    "indentationRules": {                     // Auto-indentation
        "increaseIndentPattern": "...",       // Indent after these patterns
        "decreaseIndentPattern": "..."        // Unindent on these patterns
    }
}
```

**How it works**:
- VSCode's editor reads this configuration
- When you type `{`, it automatically inserts `}` based on `autoClosingPairs`
- When you press `Ctrl+/`, it inserts `//` based on `comments.lineComment`
- Indentation is adjusted automatically based on the regex patterns

---

### 3. columba.tmLanguage.json (TextMate Grammar)

**Purpose**: Defines syntax highlighting rules using TextMate grammar format.

**Structure**:

```json
{
    "scopeName": "source.columba",            // Unique scope identifier
    "patterns": [                             // Top-level patterns to match
        { "include": "#keywords" },
        { "include": "#strings" },
        { "include": "#comments" }
    ],
    "repository": {                           // Pattern definitions
        "keywords": {
            "patterns": [
                {
                    "name": "keyword.control.columba",  // Scope name (for theming)
                    "match": "\\b(if|else|for|while)\\b" // Regex pattern
                }
            ]
        },
        "strings": {
            "patterns": [
                {
                    "name": "string.quoted.double.columba",
                    "begin": "\"",                    // Start of string
                    "end": "\"",                      // End of string
                    "patterns": [                     // Nested patterns inside strings
                        {
                            "name": "constant.character.escape.columba",
                            "match": "\\\\."          // Escape sequences
                        }
                    ]
                }
            ]
        }
    }
}
```

**How it works**:

1. **Tokenization**: VSCode reads your file line by line
2. **Pattern Matching**: For each character, it tries to match patterns in order
3. **Scope Assignment**: When a pattern matches, that text is assigned a scope name
4. **Theming**: Your theme maps scope names to colors

**Example**:

```columba
for (var i = 0; i < 10; i++) {
```

Is tokenized as:

```
"for"  → keyword.control.columba        (colored purple by most themes)
"("    → punctuation
"var"  → storage.type.columba           (colored blue)
"i"    → variable.other.columba         (colored white)
"="    → keyword.operator.assignment    (colored white)
"0"    → constant.numeric.integer       (colored green)
```

**Scope Naming Convention**:

Scopes follow a hierarchy that themes understand:
- `keyword.control` - Control flow keywords (if, for, while)
- `storage.type` - Type/declaration keywords (var, fun, class)
- `string.quoted.double` - Double-quoted strings
- `constant.numeric` - Numbers
- `support.function.builtin` - Built-in functions
- `entity.name.function` - User-defined functions
- `comment.line` - Line comments

---

### 4. extension.ts (TypeScript Provider)

**Purpose**: Provides advanced language features like autocomplete and hover tooltips.

**How VSCode Extensions Work**:

VSCode has an extension API that lets you register "providers" for different features:

```typescript
// 1. Extension is activated when .pg files are opened
export function activate(context: vscode.ExtensionContext) {

    // 2. Register a completion provider
    const completionProvider = vscode.languages.registerCompletionItemProvider(
        'columba',  // Language ID
        {
            // 3. This function is called when user triggers autocomplete
            provideCompletionItems(document, position) {
                // 4. Return list of suggestions
                return [
                    new vscode.CompletionItem('print', vscode.CompletionItemKind.Function)
                ];
            }
        }
    );

    // 5. Register a hover provider
    const hoverProvider = vscode.languages.registerHoverProvider(
        'columba',
        {
            // 6. Called when user hovers over a word
            provideHover(document, position) {
                const word = document.getText(document.getWordRangeAtPosition(position));

                // 7. Return documentation for that word
                if (word === 'print') {
                    return new vscode.Hover('Prints values to console');
                }
            }
        }
    );
}
```

**Flow Diagram**:

```
User Types "pr"
      │
      ▼
VSCode triggers autocomplete
      │
      ▼
Calls provideCompletionItems(document, position)
      │
      ▼
Extension checks:
  - Is "pr" a function?
  - Are required modules imported?
      │
      ▼
Returns completion items with documentation
      │
      ▼
VSCode shows dropdown with:
  ┌─────────────────────────┐
  │ print                   │
  │ Function                │
  │ Prints values to console│
  └─────────────────────────┘
```

**Key Features Implemented**:

#### 4.1 Import-Aware Autocomplete

```typescript
// Track which modules are imported in each file
const documentImports = new Map<string, Set<string>>();

function parseImports(document) {
    const imports = new Set<string>();
    const text = document.getText();
    const importRegex = /import\s+"([^"]+)"/g;  // Matches: import "math"

    let match;
    while ((match = importRegex.exec(text)) !== null) {
        imports.add(match[1]);  // Add "math" to set
    }
    return imports;
}
```

**How it works**:
1. When document opens/changes, scan for `import "moduleName"` statements
2. Store imported modules in a Map: `document URI → Set of module names`
3. When providing completions:
   - Check if function requires a module
   - Only show if module is imported or function is always available

**Example**:

```columba
// File 1: No imports
print(...)  ← Available (no module required)
sin(...)    ← NOT shown (requires "math" module)

// File 2: With import
import "math"
print(...)  ← Available
sin(...)    ← NOW shown (math is imported)
```

#### 4.2 Hover Documentation

```typescript
provideHover(document, position) {
    const word = document.getText(document.getWordRangeAtPosition(position));

    // Look up function in documentation database
    const doc = functionDocs[word];
    if (doc) {
        const markdown = new vscode.MarkdownString();
        markdown.appendCodeblock(doc.signature, 'columba');  // Code block
        markdown.appendMarkdown(doc.description);            // Description

        // Add parameter info
        doc.parameters.forEach(param => {
            markdown.appendMarkdown(`- \`${param.name}\`: ${param.description}\n`);
        });

        return new vscode.Hover(markdown);
    }
}
```

**Rendered as**:

```
┌────────────────────────────────────┐
│ sin(angle)                         │
│                                    │
│ Returns the sine of an angle      │
│ (in radians)                      │
│                                    │
│ Parameters:                        │
│ - angle: Angle in radians         │
│                                    │
│ Returns: number                    │
│ Module: math                       │
└────────────────────────────────────┘
```

---

## How Colors Work (Theming)

Your grammar assigns scopes, but colors come from themes:

```
Grammar File                    Theme File
────────────                    ──────────
match: "\\b(for)\\b"           "keyword.control": {
name: "keyword.control"    →      "foreground": "#C586C0"
                                }
```

**Popular scope → color mappings**:

| Scope                        | Typical Color | What       |
|------------------------------|---------------|------------|
| `keyword.control`            | Purple/Pink   | if, for    |
| `storage.type`               | Blue          | var, fun   |
| `string.quoted`              | Orange/Red    | "strings"  |
| `constant.numeric`           | Light Green   | 123, 45.6  |
| `support.function.builtin`   | Yellow        | print, sin |
| `entity.name.function`       | Yellow        | myFunc()   |
| `comment`                    | Gray/Green    | // comment |

---

## Building and Installing

### 1. Development Setup

```bash
cd pg-language-vscode
npm install
npm run compile  # Compiles TypeScript → JavaScript
```

This creates `out/extension.js` from `src/extension.ts`.

### 2. Testing

Press `F5` in VSCode to launch Extension Development Host (a new VSCode window with your extension loaded).

### 3. Packaging

```bash
npm install -g vsce
vsce package
```

This creates `columba-language-0.1.0.vsix`.

### 4. Installation

**Option A: Local**
```bash
code --install-extension columba-language-0.1.0.vsix
```

**Option B: Manual**
1. VSCode → Extensions view
2. `...` menu → Install from VSIX
3. Select the `.vsix` file

**Option C: Marketplace** (requires publisher account)
```bash
vsce publish
```

---

## Debugging

### Enable Extension Logging

1. Help → Toggle Developer Tools
2. Console tab shows extension logs

Add logging to your extension:

```typescript
console.log('Extension activated');
console.log('Providing completions for:', word);
```

### Debug Grammar

1. Command Palette (`Ctrl+Shift+P`)
2. "Developer: Inspect Editor Tokens and Scopes"
3. Click on any word to see its scopes

---

## File Structure Summary

```
pg-language-vscode/
├── package.json                    # Extension manifest
├── language-configuration.json      # Editor behavior
├── tsconfig.json                   # TypeScript config
├── syntaxes/
│   └── columba.tmLanguage.json    # Syntax highlighting
├── src/
│   └── extension.ts                # IntelliSense provider
├── out/
│   └── extension.js                # Compiled output
└── README.md                       # User documentation
```

---

## Extension Lifecycle

```
1. User opens .pg file
         ↓
2. VSCode checks package.json for extensions: [".pg"]
         ↓
3. Activates extension: calls activate() in extension.ts
         ↓
4. Loads grammar file for syntax highlighting
         ↓
5. Loads language configuration for editor behavior
         ↓
6. Registers completion & hover providers
         ↓
7. User types → provideCompletionItems() called
         ↓
8. User hovers → provideHover() called
         ↓
9. User closes VSCode → deactivate() called
```

---

## Advanced Topics

### Adding a New Built-in Function

1. **Update grammar** (syntaxes/columba.tmLanguage.json):
```json
"match": "\\b(print|logInfo|myNewFunc)\\b"
```

2. **Add documentation** (src/extension.ts):
```typescript
functionDocs['myNewFunc'] = {
    signature: 'myNewFunc(param)',
    description: 'Does something cool',
    parameters: [{ name: 'param', description: 'The parameter' }],
    returns: 'number',
    module: 'mymodule'
};
```

3. **Recompile**:
```bash
npm run compile
```

### Adding Snippets

In package.json:
```json
"contributes": {
    "snippets": [
        {
            "language": "columba",
            "path": "./snippets/columba.json"
        }
    ]
}
```

Create snippets/columba.json:
```json
{
    "For Loop": {
        "prefix": "for",
        "body": [
            "for (var ${1:i} = 0; $1 < ${2:10}; $1 = $1 + 1) {",
            "\t$0",
            "}"
        ],
        "description": "For loop"
    }
}
```

---

## Common Issues

### Syntax highlighting not working
- Check scopeName matches in package.json and .tmLanguage.json
- Run "Developer: Inspect Editor Tokens" to debug

### Autocomplete not showing
- Ensure extension.ts is compiled (`npm run compile`)
- Check console for errors (Help → Toggle Developer Tools)
- Verify language ID matches in package.json and registerCompletionItemProvider

### Changes not appearing
- Reload window: `Ctrl+Shift+P` → "Developer: Reload Window"
- Or restart VSCode

---

## References

- [VSCode Extension API](https://code.visualstudio.com/api)
- [Language Extensions Guide](https://code.visualstudio.com/api/language-extensions/overview)
- [TextMate Grammar](https://macromates.com/manual/en/language_grammars)
- [Scope Naming](https://www.sublimetext.com/docs/scope_naming.html)