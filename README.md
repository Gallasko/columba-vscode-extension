# Columba Language Support for Visual Studio Code

Syntax highlighting, autocomplete, and language support for the Columba scripting language (.pg files).

## Features

### Syntax Highlighting
Full syntax highlighting for Columba language features including:
- **Keywords**: `if`, `else`, `for`, `while`, `var`, `fun`, `import`, `class`, `return`, `break`, `continue`
- **Built-in functions**: Organized by module
  - I/O: `print`, `logInfo`, `log`, `__dprint`
  - ECS: `getEntity`, `createTexture`, `attachComp`, `sendEvent`
  - Math: `sin`, `cos`, `tan`, `sqrt`, `abs`, `floor`, `ceil`, `round`, `min`, `max`, `pow`
  - String: `toString`, `toInt`, `toFloat`
  - Random: `random`, `seed`
- **Comments**: Line comments (`//`) and block comments (`/* */`)
- **Strings**: Double and single quotes with escape sequence highlighting
- **Numbers**: Integers and floating-point numbers
- **Operators**: Arithmetic, comparison, logical, and bitwise
- **Special variables**: `sysData`, `event`, `deltaTime`, `this`, `PI`

### IntelliSense (Autocomplete)
- Smart autocomplete for built-in functions
- **Import-aware**: Functions only appear when their module is imported
  - `import "math"` → unlocks `sin`, `cos`, `sqrt`, etc.
  - `import "ecs"` → unlocks `getEntity`, `attachComp`, etc.
- Keyword suggestions
- Special variable suggestions with descriptions

### Hover Documentation
- Hover over any built-in function to see:
  - Function signature
  - Description
  - Parameter details
  - Return type
  - Required module (if any)
- Documentation for special variables

### Editor Features
- **Auto-closing pairs**: Automatic closing of brackets, quotes, and parentheses
- **Comment toggling**: Use `Ctrl+/` (or `Cmd+/` on Mac) to toggle line comments
- **Bracket matching**: Visual bracket matching and navigation
- **Code folding**: Fold code blocks based on braces and region markers
- **Smart indentation**: Automatic indentation based on code structure

## Installation

### Method 1: Install from VSIX (Recommended)

1. Package the extension:
   ```bash
   cd pg-language-vscode
   npm install
   npm run compile
   npm install -g vsce
   vsce package
   ```

2. Install the generated `.vsix` file in VSCode:
   - Open VSCode
   - Go to Extensions view (`Ctrl+Shift+X` or `Cmd+Shift+X`)
   - Click the "..." menu at the top of the Extensions view
   - Select "Install from VSIX..."
   - Choose the generated `columba-language-0.1.0.vsix` file

### Method 2: Install from Source (Development)

1. Copy the extension to your VSCode extensions folder:

   **Linux/Mac:**
   ```bash
   cp -r pg-language-vscode ~/.vscode/extensions/columba-language
   cd ~/.vscode/extensions/columba-language
   npm install
   npm run compile
   ```

   **Windows:**
   ```powershell
   xcopy /E /I pg-language-vscode %USERPROFILE%\.vscode\extensions\columba-language
   cd %USERPROFILE%\.vscode\extensions\columba-language
   npm install
   npm run compile
   ```

2. Reload VSCode (`Ctrl+Shift+P` or `Cmd+Shift+P` → "Developer: Reload Window")

### Method 3: Development Mode

1. Open the extension folder in VSCode:
   ```bash
   code pg-language-vscode
   ```

2. Press `F5` to launch a new VSCode window with the extension loaded

3. Make changes to the extension and reload the window to test

## Usage

Once installed, the extension automatically activates for any `.pg` files. Open any `.pg` script and you'll see syntax highlighting applied.

### Import-Aware IntelliSense Example

```columba
// Without imports - only basic functions available
print("Hello")  // ✓ Available

// With math import - math functions now appear
import "math"

var angle = PI / 4
var result = sin(angle)  // ✓ sin() now available with autocomplete

// Hover over 'sin' to see documentation:
// sin(angle)
// Returns the sine of an angle (in radians)
// Parameters:
//   - angle: Angle in radians
// Returns: number
// Module: math
```

## Language Examples

### Variables and Types
```columba
var x = 10
var name = "Player"
var speed = 2.5
var isActive = true
```

### Functions
```columba
fun greet(name) {
    print("Hello, " + name)
    return true
}

fun calculateDistance(x1, y1, x2, y2) {
    var dx = x2 - x1
    var dy = y2 - y1
    return sqrt(dx * dx + dy * dy)
}
```

### Control Flow
```columba
if (x > 5) {
    logInfo("x is greater than 5")
} else {
    logInfo("x is 5 or less")
}

for (var i = 0; i < 10; i = i + 1) {
    print(i)
}

while (isRunning) {
    update()
}
```

### Classes
```columba
class Player {
    fun init(name) {
        this.name = name
        this.health = 100
    }

    fun takeDamage(amount) {
        this.health = this.health - amount
    }
}

var player = Player("Hero")
player.takeDamage(10)
```

### ECS Operations
```columba
import "ecs"
import "texture"

var entity = getEntity(playerId)
entity["PositionComponent"].setX(100)
entity["PositionComponent"].setY(200)

var sprite = createTexture("Player", 32, 32)
attachComp(sprite, "Collision", "layerId", 0, "scale", 1.0)

sendEvent("GameOver", "score", 1000, "reason", "completed")
```

### Math Operations
```columba
import "math"

var angle = PI / 4
var x = cos(angle) * 10
var y = sin(angle) * 10

var distance = sqrt(x * x + y * y)
var rounded = round(distance)
```

## Customization

You can customize the colors of syntax elements by modifying your VSCode theme or adding custom color overrides in your settings:

```json
{
    "editor.tokenColorCustomizations": {
        "textMateRules": [
            {
                "scope": "keyword.control.columba",
                "settings": {
                    "foreground": "#C586C0",
                    "fontStyle": "bold"
                }
            },
            {
                "scope": "support.function.builtin.math.columba",
                "settings": {
                    "foreground": "#DCDCAA"
                }
            }
        ]
    }
}
```

## Development

### Project Structure

```
pg-language-vscode/
├── package.json                    # Extension manifest
├── language-configuration.json      # Editor behavior (auto-close, comments)
├── tsconfig.json                   # TypeScript configuration
├── syntaxes/
│   └── columba.tmLanguage.json    # Syntax highlighting rules
├── src/
│   └── extension.ts                # IntelliSense provider (TypeScript)
├── out/
│   └── extension.js                # Compiled JavaScript
├── README.md                       # This file
└── HOW_IT_WORKS.md                # Detailed technical documentation
```

### Building

```bash
npm install        # Install dependencies
npm run compile    # Compile TypeScript
npm run watch      # Watch mode for development
```

### Adding New Functions

See [HOW_IT_WORKS.md](HOW_IT_WORKS.md) for detailed instructions on:
- How the extension works internally
- How to add new built-in functions
- How to extend syntax highlighting
- How to debug the extension

## Troubleshooting

### Syntax highlighting not working
- Check that the file has a `.pg` extension
- Reload window: `Ctrl+Shift+P` → "Developer: Reload Window"

### Autocomplete not showing
- Ensure the extension compiled successfully: `npm run compile`
- Check for errors: Help → Toggle Developer Tools → Console tab
- Verify imports are correct in your `.pg` file

### Function not appearing in autocomplete
- Check if the function requires a module import
- Make sure the module is imported: `import "moduleName"`

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Known Issues

None at this time. Please report issues on the GitHub repository.

## License

MIT

## Release Notes

### 0.1.0 - Initial Release

- Syntax highlighting for Columba language (.pg files)
- IntelliSense with import-aware autocomplete
- Hover documentation for built-in functions
- Auto-closing pairs for brackets and quotes
- Comment toggling support
- Code folding support
- Smart indentation