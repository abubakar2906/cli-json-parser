# 📦 Package Inspector CLI

A terminal-based Node.js project analyzer built with TypeScript.

The application reads a project's `package.json` file, extracts useful metadata, formats the information into readable terminal output, and performs basic dependency security analysis.

## ✨ Features

- ✅ Read and parse `package.json`
- ✅ Display project metadata
- ✅ Display scripts
- ✅ Display dependencies
- ✅ Display development dependencies
- ✅ Security analysis for risky dependency patterns
- ✅ CLI folder targeting
- ✅ Modular TypeScript architecture

## 🚀 Usage

### Run against current directory

```bash
npm start ./
```

### Run against another project

```bash
npm start ../some-project
```

## 📋 Example Output

```
Project: my-project
Version: 1.0.0

Scripts
------
start: node index.js
dev: ts-node src/index.ts

Dependencies
-----------
express: ^4.18.2
typescript: ^5.0.0

Dev Dependencies
---------------
eslint: ^9.0.0

Security Warnings
-----------------
[WARNING] postinstall script detected
[WARNING] some-package uses latest version
```

## 📁 Project Structure

```
src/
├── index.ts
├── reader.ts
├── formatter.ts
├── printer.ts
├── security.ts
└── types.ts
```

## 🏗️ Architecture

```
CLI Input
    ↓
Locate package.json
    ↓
Read file contents
    ↓
Parse JSON
    ↓
Extract metadata
    ↓
Run security analysis
    ↓
Format output
    ↓
Print results
```

## 📚 Core Concepts Practiced

### File I/O
Reads filesystem data using Node.js filesystem APIs.

### JSON Parsing
Converts raw JSON text into JavaScript objects using `JSON.parse()`

### Object Traversal
Traverses:
- `scripts`
- `dependencies`
- `devDependencies`

### CLI Arguments
Accepts dynamic project paths from terminal input.

### Modular Architecture
Separates responsibilities into dedicated modules:
- file reading
- formatting
- printing
- security analysis

### Data Transformation
Transforms raw project metadata into structured terminal output.

### Security Analysis
Performs lightweight dependency and script analysis.

## 🔒 Security Checks

The analyzer currently detects:

- `preinstall` scripts
- `install` scripts
- `postinstall` scripts
- Dependencies using `"latest"` version
- Git-based dependencies
- Local file dependencies

### Why Security Analysis Matters

Install hooks and unpinned dependencies can introduce supply-chain security risks. This project demonstrates how static metadata analysis can identify potentially risky project configurations.

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe JavaScript
- **ts-node** - TypeScript execution for Node.js

## 📦 Installation

```bash
npm install
```

## 🚀 Development

Start the CLI:

```bash
npm start ./
```

## 💡 Concepts Learned

- TypeScript fundamentals
- Node.js filesystem APIs
- JSON parsing
- Object iteration
- CLI application design
- Modular architecture
- Data analysis pipelines
- Dependency metadata inspection
- Basic supply-chain security concepts

## ⚠️ Limitations

- Only analyzes data available inside `package.json`
- Does not query external vulnerability databases
- Security checks are heuristic-based
- Dependency risk analysis is intentionally lightweight