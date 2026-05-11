# highlight-js-terraform

Terraform language support for highlight.js.

This package provides a custom highlight.js grammar for Terraform and HCL-style configuration files. It is intended for use in Node.js tooling, server-side rendering, static site generation, or browser bundles where you want explicit Terraform syntax highlighting.

## Features

- Highlights core Terraform block types such as `resource`, `data`, `module`, `variable`, `output`, `locals`, and `terraform`
- Supports Terraform comments: `#`, `//`, and `/* ... */`
- Supports quoted strings, heredoc strings, and interpolation expressions such as `${var.name}`
- Recognizes common Terraform references like `var.foo`, `local.bar`, `module.vpc.id`, and `data.aws_caller_identity.current`
- Highlights attribute assignments, function calls, numbers, operators, and punctuation
- Registers aliases for both `terraform` via package naming and language aliases `tf` and `hcl`

## Installation

Install the package dependencies with npm:

```bash
npm install
```

If you are consuming this grammar from another project, install `highlight.js` and this package together:

```bash
npm install highlight.js highlight-js-terraform
```

## Usage

### Node.js

Register the language with a core highlight.js instance and then highlight Terraform source explicitly.

```js
const hljs = require('highlight.js/lib/core');
const terraform = require('highlight-js-terraform');

hljs.registerLanguage('terraform', terraform);

const source = `resource "aws_s3_bucket" "logs" {
  bucket = "example-logs"
}`;

const result = hljs.highlight(source, { language: 'terraform' });
console.log(result.value);
```

You can also use the `tf` or `hcl` aliases after registration:

```js
const result = hljs.highlight('variable "name" { type = string }', {
  language: 'tf'
});
```

### Browser

When bundling for the browser, import `highlight.js/lib/core`, register the language, and call `highlightElement` or `highlightAll`.

```js
import hljs from 'highlight.js/lib/core';
import terraform from 'highlight-js-terraform';

hljs.registerLanguage('terraform', terraform.default || terraform);

document.querySelectorAll('pre code.language-terraform').forEach((element) => {
  hljs.highlightElement(element);
});
```

Example markup:

```html
<pre><code class="language-terraform">
module "network" {
  source = "terraform-aws-modules/vpc/aws"
}
</code></pre>
```

## Examples

Sample Terraform fixtures used during development are available in `test/fixtures/` and cover:

- basic resource and provider declarations
- variables, locals, and outputs
- module usage and interpolation
- nested structures, heredocs, comments, and escaped strings

## Development

Install dependencies and work from the project root:

```bash
npm install
```

Current scripts:

```bash
npm test
npm run dev
```

Note: the project scaffolding includes these commands already, but the full test harness is planned as part of the next implementation step.

## Contributing

Contributions should stay focused on Terraform highlighting behavior.

1. Add or update a Terraform fixture in `test/fixtures/` that demonstrates the syntax you want to support.
2. Update `src/terraform.js` with the smallest grammar change that covers the case.
3. Prefer low-noise relevance rules to avoid false positives in highlight.js auto-detection.
4. Keep changes compatible with highlight.js 11.x unless there is an explicit reason to raise the version floor.
5. Validate changes against both simple Terraform snippets and nested real-world configuration examples.

## Compatibility

- Node.js `>= 12`
- highlight.js `^11.0.0`

## License

BSD-3-Clause
