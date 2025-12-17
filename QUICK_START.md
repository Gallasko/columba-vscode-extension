# Quick Start Guide - Columba VSCode Extension

## Installation (Fast Track)

### Option 1: Copy to Extensions Folder (Fastest)

```bash
cd /home/gallasko/PgEngine
cp -r pg-language-vscode ~/.vscode/extensions/columba-language
cd ~/.vscode/extensions/columba-language
npm install
npm run compile
```

Then reload VSCode: `Ctrl+Shift+P` → "Developer: Reload Window"

### Option 2: Package as VSIX (Recommended for Distribution)

```bash
cd /home/gallasko/PgEngine/pg-language-vscode
npm install
npm run compile
npm install -g vsce
vsce package
```

This creates `columba-language-0.1.0.vsix`. Install it via:
- VSCode → Extensions → `...` menu → "Install from VSIX"

## Test It Works

1. Create a test file: `test.pg`

2. Add this code:

```columba
import "math"

fun greet(name) {
    print("Hello, " + name)
}

var angle = PI / 4
var result = sin(angle)
```

3. Verify:
   - ✅ Keywords (`fun`, `var`, `import`) are highlighted
   - ✅ Typing `s` shows autocomplete with `sin`, `sqrt`, etc.
   - ✅ Hovering over `sin` shows documentation
   - ✅ Typing `"` auto-closes with another `"`
   - ✅ `Ctrl+/` toggles comments

## What You Get

- **Syntax Highlighting**: All keywords, strings, numbers, operators colored
- **Autocomplete**: Smart suggestions based on imports
- **Hover Docs**: Function documentation on hover
- **Auto-close**: Brackets and quotes
- **Comment Toggle**: `Ctrl+/`

## Troubleshooting

**Nothing works?**
```bash
cd ~/.vscode/extensions/columba-language
npm run compile
```
Then reload VSCode window.

**Autocomplete not showing?**
- Check imports: Functions like `sin()` need `import "math"`
- Reload window: `Ctrl+Shift+P` → "Developer: Reload Window"

**Want to debug?**
- Help → Toggle Developer Tools → Console tab
- Look for errors related to "Columba" or "extension"

## File Locations

- Extension code: `~/.vscode/extensions/columba-language/`
- Grammar: `syntaxes/columba.tmLanguage.json`
- IntelliSense: `src/extension.ts` (compile to `out/extension.js`)

## Next Steps

- Read [HOW_IT_WORKS.md](HOW_IT_WORKS.md) to understand the internals
- Read [README.md](README.md) for full documentation
- Add more functions to `src/extension.ts` and recompile

Enjoy coding in Columba! 🚀