# highlight-js-terraform: Requirements

## Project Overview

**highlight-js-terraform** is a JavaScript module that implements syntax highlighting support for the **Terraform** language within the [highlight.js](https://highlightjs.org/) library.

### What is Terraform?

Terraform is an Infrastructure as Code (IaC) tool that allows users to define and provision cloud infrastructure using a declarative configuration language. Terraform configurations are written in `.tf` files using HashiCorp Configuration Language (HCL).

### What is highlight.js?

highlight.js is a popular JavaScript syntax highlighter with support for 192+ languages. It works in both browser environments and on the server (Node.js), and is widely used for code highlighting across the web. The library is language-agnostic and features automatic language detection capabilities.

---

## Purpose

This module provides syntax highlighting for Terraform configurations by defining:
- Terraform keywords and built-in functions
- Terraform data types and literals
- Comment syntax (single-line and multi-line)
- String handling (including variable interpolation)
- Block and attribute structures
- Numbers and identifiers
- Proper scoping for different language elements

---

## Technical Requirements

### Core Dependencies

1. **highlight.js**: The module must be compatible with the highlight.js library
   - Supports highlight.js v11.x and newer
   - Works with the library's language definition API

2. **Node.js Runtime**: For development and testing
   - Node.js >= 12.x
   - npm >= 6.x

### Language Definition Structure

The module must export a language definition object that includes:

#### 1. **Keywords**
   - Terraform keywords: `resource`, `data`, `variable`, `output`, `locals`, `module`, `terraform`, `provider`, etc.
   - Built-in functions: `file()`, `jsonencode()`, `merge()`, `concat()`, etc.
   - Type hints: `string`, `number`, `bool`, `list`, `map`, `set`, `object`, `tuple`
   - Boolean literals: `true`, `false`
   - Special keywords: `for_each`, `count`, `depends_on`, `lifecycle`

#### 2. **Syntax Elements**
   - **Comments**: 
     - Single-line: `#` and `//`
     - Multi-line: `/* ... */`
   - **Strings**: 
     - Double-quoted strings with escape sequences
     - Terraform interpolation syntax: `${...}`
     - String templates and heredoc syntax
   - **Numbers**: 
     - Integers
     - Floats/decimals
   - **Identifiers**: Variable names, resource names, block labels
   - **Operators**: `=`, `!=`, `==`, `>`, `<`, `>=`, `<=`, `&&`, `||`, `!`, `+`, `-`, `*`, `/`, `%`, `?`, `:`

#### 3. **Block Structures**
   - Resource blocks: `resource "type" "name" { ... }`
   - Data blocks: `data "type" "name" { ... }`
   - Module blocks: `module "name" { ... }`
   - Variable blocks: `variable "name" { ... }`
   - Output blocks: `output "name" { ... }`
   - Local blocks: `locals { ... }`
   - Terraform blocks: `terraform { ... }`
   - Provider blocks: `provider "name" { ... }`

#### 4. **Scope Classes**
   - `keyword`: Terraform keywords
   - `string`: String literals
   - `number`: Numeric values
   - `comment`: Comments
   - `literal`: Boolean values (`true`, `false`)
   - `function`: Built-in functions
   - `variable`: Variable references
   - `type`: Type keywords
   - `attr`: Attribute names
   - `title`: Block type/resource names

---

## Language Detection

The module should support:

1. **File Extension Matching**: `.tf` extension recognition
2. **Language Auto-Detection**: Heuristics to detect Terraform code through:
   - Presence of Terraform-specific keywords
   - Block structure patterns (e.g., `resource "..." "..."`)
   - Common Terraform built-in functions
3. **Relevance Scoring**: High-relevance patterns for accurate detection (e.g., `resource`, `provider`)

---

## Module Format

The module must follow highlight.js conventions:

```javascript
export default function(hljs) {
  return {
    name: 'Terraform',
    aliases: ['tf'],
    case_insensitive: false,
    keywords: { /* ... */ },
    contains: [ /* ... */ ],
    // other configuration
  };
}
```

### Required Exports
- Default export: Language definition function
- Function parameter: `hljs` object providing utilities and pre-defined modes
- Return value: Language definition object with required metadata

---

## Testing Requirements

The module should include:

1. **Test Files**: Sample Terraform configurations for validation
   - Basic resource definitions
   - Variable declarations
   - Module usage
   - Comments and strings with interpolation
   - Nested structures

2. **Functionality Testing**:
   - Verify correct highlighting of all language elements
   - Ensure proper handling of edge cases (escaped characters, nested blocks, etc.)
   - Validate language detection accuracy

3. **Integration Testing**:
   - Confirm module loads correctly in highlight.js
   - Test with both CommonJS and ES6 module systems
   - Verify compatibility with different highlight.js versions

---

## Deliverables

1. **terraform.js**: Main language definition module
2. **test/**: Directory containing test files
   - Sample `.tf` files for validation
   - Test harness (if applicable)
3. **README.md**: Usage instructions and examples
4. **requirements.md**: This file (project documentation)

---

## Compatibility

- **Browser**: Works with highlight.js in all modern browsers (via bundling or manual registration)
- **Server (Node.js)**: Can be required/imported for server-side highlighting
- **CDN**: Can be distributed via CDN alongside highlight.js builds
- **Package Managers**: Will be available for npm/yarn installation

---

## References

- [highlight.js Documentation](https://highlightjs.readthedocs.io/)
- [Language Definition Guide](https://highlightjs.readthedocs.io/en/latest/language-guide.html)
- [highlight.js GitHub Repository](https://github.com/highlightjs/highlight.js)
- [Terraform Language Documentation](https://www.terraform.io/language)
- [Terraform Configuration Reference](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)

---

## Notes

- This module implements a standalone highlight.js language definition for Terraform
- It can be contributed to the official highlight.js repository or distributed independently
- The implementation should prioritize accuracy in highlighting common Terraform patterns while maintaining reasonable performance
