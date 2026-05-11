# Implementation Tasks

## 1. Project Setup
- [x] Initialize `package.json` with metadata (name, version, description, main entry point)
- [x] Set up directory structure: `/src/terraform.js`, `/test/`, `/examples/`
- [x] Configure build tools if needed (npm scripts for testing)

## 2. Create Language Definition (`src/terraform.js`)
- [x] Define Terraform keywords (resource, data, variable, output, etc.)
- [x] Define built-in functions (file, merge, concat, jsonencode, etc.)
- [x] Define type keywords (string, number, bool, list, map, object, etc.)
- [x] Create regex patterns for:
  - [x] Comments (single-line `#` and `//`, multi-line `/* */`)
  - [x] Strings (double-quoted with escape sequences)
  - [x] String interpolation (`${...}`)
  - [x] Numbers (integers and floats)
  - [x] Identifiers and attributes
- [x] Define block structures (resource, data, module, variable, output, locals, provider, terraform)
- [x] Set scope classes for proper highlighting
- [x] Configure language metadata (name, aliases, case-sensitivity)

## 3. Implement Syntax Highlighting Patterns
- [x] Handle attribute-value pairs (e.g., `name = "value"`)
- [x] Highlight string templates and heredoc syntax
- [x] Capture variable references and function calls
- [x] Handle nested blocks and curly brace matching
- [x] Set relevance scores for auto-detection

## 4. Create Test Files (`test/`)
- [x] Create sample Terraform configurations covering:
  - [x] Basic resource declarations
  - [x] Variable and output definitions
  - [x] Module usage
  - [x] Comments and strings with interpolation
  - [x] Complex nested structures
  - [x] Edge cases (escaped characters, special syntax)

## 5. Create Documentation
- [x] Write `README.md`: Usage instructions, examples, features
- [x] Add installation guidelines
- [x] Include browser and Node.js usage examples
- [x] Add contributing guidelines

## 6. Testing & Validation
- [ ] Write test/validation script to highlight sample code
- [ ] Verify accurate highlighting of all language elements
- [ ] Test language auto-detection
- [ ] Validate with highlight.js integration

## 7. Integration & Distribution
- [ ] Test with highlight.js library (both import methods)
- [ ] Package for npm/distribution
- [ ] Optional: Submit to official highlight.js repository
