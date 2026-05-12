const assert = require('assert');

const hljs = require('highlight.js/lib/core');
const terraformModule = require('../src/terraform');

const terraform = terraformModule.default || terraformModule;
const source = 'resource "aws_s3_bucket" "logs" { bucket = "example" }';

hljs.registerLanguage('terraform', terraform);

const result = hljs.highlight(source, { language: 'terraform' });

assert.strictEqual(result.language, 'terraform');
assert(result.value.includes('hljs-keyword'));
assert(result.value.includes('hljs-attr'));
assert(result.value.includes('hljs-string'));

console.log('CommonJS integration passed.');