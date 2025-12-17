# Installation Instructions

The extension is ready to install! The JavaScript has been pre-compiled for you.

## Quick Install (Recommended)

**From WSL/Linux:**

```bash
# Copy extension to VSCode extensions folder
cp -r /home/gallasko/PgEngine/pg-language-vscode ~/.vscode/extensions/columba-language
```

**From Windows:**

Since you're using WSL, VSCode extensions are actually installed in Windows. Use one of these methods:

### Method 1: Via WSL Path

```bash
cp -r /home/gallasko/PgEngine/pg-language-vscode /mnt/c/Users/YOUR_USERNAME/.vscode/extensions/columba-language
```

Replace `YOUR_USERNAME` with your Windows username.

### Method 2: Via File Explorer

1. Open File Explorer
2. Navigate to: `\\wsl.localhost\Debian\home\gallasko\PgEngine\pg-language-vscode`
3. Copy the entire folder
4. Paste to: `C:\Users\YOUR_USERNAME\.vscode\extensions\columba-language`

### Method 3: Create Symlink (Advanced)

```bash
# From WSL
ln -s /home/gallasko/PgEngine/pg-language-vscode /mnt/c/Users/YOUR_USERNAME/.vscode/extensions/columba-language
```

## After Installation

1. **Reload VSCode**: Press `Ctrl+Shift+P`, type "Reload Window" and press Enter

2. **Test it works**:
   - Open any `.pg` file
   - You should see syntax highlighting
   - Type `import "math"` and then start typing `sin` - you should get autocomplete
   - Hover over `sin` to see documentation

## Troubleshooting

### Extension not loading

Check VSCode extension folder path:
- **Windows**: `C:\Users\YOUR_USERNAME\.vscode\extensions\`
- The folder should be named `columba-language`

### Syntax highlighting works but no autocomplete

The extension loaded! But IntelliSense might have an error. Check:
1. Open: Help → Toggle Developer Tools → Console tab
2. Look for errors mentioning "Columba" or "extension"
3. If you see module errors, the extension.js file is working but might need the vscode module

### Still not working?

The extension has two parts:
1. **Syntax highlighting** (always works - just JSON files)
2. **IntelliSense** (requires Node.js modules)

If IntelliSense doesn't work, you still get full syntax highlighting! To enable IntelliSense, you need to:

```bash
# Install Node.js in WSL
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Then reinstall extension dependencies
cd /home/gallasko/PgEngine/pg-language-vscode
npm install
```

## File Structure

Your extension should look like this in the extensions folder:

```
~/.vscode/extensions/columba-language/
├── package.json                    ✓ Extension manifest
├── language-configuration.json      ✓ Editor behavior
├── syntaxes/
│   └── columba.tmLanguage.json    ✓ Syntax highlighting
├── out/
│   └── extension.js                ✓ IntelliSense (pre-compiled)
├── README.md
└── ... (other files)
```

## Verification

After installation, verify it works:

1. Create a test file: `test.pg`

```columba
import "math"

var x = PI / 2
var result = sin(x)

fun greet(name) {
    print("Hello, " + name)
}
```

2. Check that:
   - ✅ `import`, `var`, `fun` are highlighted (purple/blue)
   - ✅ Strings are colored (orange/red)
   - ✅ `PI`, `sin`, `print` are highlighted as functions (yellow)
   - ✅ Typing `s` after `import "math"` shows `sin` in autocomplete
   - ✅ Hovering over `sin` shows documentation tooltip
   - ✅ Typing `"` auto-closes with another `"`
   - ✅ `Ctrl+/` toggles `//` comments

If all checks pass - **you're done!** 🎉

If only syntax highlighting works (first 3 items), IntelliSense needs Node.js modules.
