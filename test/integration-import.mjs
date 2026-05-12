import assert from 'node:assert';
import hljs from 'highlight.js/lib/core';
import terraformModule from '../src/terraform.js';

const terraform = terraformModule.default || terraformModule;
const source = 'resource "aws_s3_bucket" "logs" { bucket = "example" }';

hljs.registerLanguage('terraform', terraform);

const result = hljs.highlight(source, { language: 'terraform' });

assert.strictEqual(result.language, 'terraform');
assert(result.value.includes('hljs-keyword'));
assert(result.value.includes('hljs-attr'));
assert(result.value.includes('hljs-string'));

console.log('ES module integration passed.');