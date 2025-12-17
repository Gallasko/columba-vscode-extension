# Change Log

All notable changes to the "columba-language" extension will be documented in this file.

## [0.1.0] - 2024-12-16

### Added
- Initial release of Columba Language Support
- Syntax highlighting for .pg files (Columba scripting language)
- Support for keywords: `if`, `else`, `for`, `while`, `var`, `fun`, `class`, `import`, `return`, `break`, `continue`
- Syntax highlighting for built-in functions organized by module:
  - I/O: `print`, `logInfo`, `log`, `__dprint`
  - ECS: `getEntity`, `createTexture`, `attachComp`, `sendEvent`
  - Math: `sin`, `cos`, `tan`, `sqrt`, `abs`, `floor`, `ceil`, `round`, `min`, `max`, `pow`
  - String: `toString`, `toInt`, `toFloat`
  - Random: `random`, `seed`
- IntelliSense autocomplete for built-in functions
- Import-aware autocomplete (functions only appear when their module is imported)
- Hover documentation for all built-in functions
- Parameter hints and return type information in tooltips
- Comment support (line `//` and block `/* */` comments)
- Auto-closing pairs for brackets, quotes, and parentheses
- Code folding support
- Bracket matching
- Smart indentation
- Special variable highlighting: `sysData`, `event`, `deltaTime`, `this`, `PI`