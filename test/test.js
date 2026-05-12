const assert = require('assert');
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const hljs = require('highlight.js/lib/core');
const json = require('highlight.js/lib/languages/json');
const plaintext = require('highlight.js/lib/languages/plaintext');

const terraformModule = require('../src/terraform');

const terraform = terraformModule.default || terraformModule;
const fixturesDir = path.join(__dirname, 'fixtures');
const grammarPath = path.join(__dirname, '..', 'src', 'terraform.js');

hljs.registerLanguage('terraform', terraform);
hljs.registerLanguage('tf', terraform);
hljs.registerLanguage('hcl', terraform);
hljs.registerLanguage('json', json);
hljs.registerLanguage('plaintext', plaintext);

const FIXTURE_SPECS = [
  {
    file: 'basic-resources.tf',
    checks: ['hljs-keyword', 'hljs-string', 'hljs-attr']
  },
  {
    file: 'variables-and-outputs.tf',
    checks: ['hljs-keyword', 'hljs-type', 'hljs-subst', 'hljs-function']
  },
  {
    file: 'modules-and-interpolation.tf',
    checks: ['hljs-keyword', 'hljs-function', 'hljs-string', 'hljs-number']
  },
  {
    file: 'nested-and-edge-cases.tf',
    checks: ['hljs-comment', 'hljs-string', 'hljs-number', 'hljs-function', 'hljs-subst']
  }
];

const AUTO_DETECT_FIXTURES = [
  'basic-resources.tf',
  'variables-and-outputs.tf',
  'nested-and-edge-cases.tf'
];

function loadFixture(fileName) {
  return fs.readFileSync(path.join(fixturesDir, fileName), 'utf8');
}

function assertContains(output, expected, context) {
  assert(
    output.includes(expected),
    `${context} did not include expected token: ${expected}`
  );
}

function runExplicitHighlightChecks() {
  for (const spec of FIXTURE_SPECS) {
    const source = loadFixture(spec.file);
    const result = hljs.highlight(source, { language: 'terraform' });

    assert.strictEqual(
      result.language,
      'terraform',
      `${spec.file} was not highlighted as terraform`
    );

    for (const className of spec.checks) {
      assertContains(result.value, className, `${spec.file} explicit highlight output`);
    }
  }
}

function runAutoDetectionChecks() {
  for (const fileName of AUTO_DETECT_FIXTURES) {
    const source = loadFixture(fileName);
    const detected = hljs.highlightAuto(source, ['terraform', 'json', 'plaintext']);

    assert.strictEqual(
      detected.language,
      'terraform',
      `${fileName} was auto-detected as ${detected.language || 'unknown'} instead of terraform`
    );
  }
}

function runAliasChecks() {
  const source = loadFixture('variables-and-outputs.tf');

  const tfResult = hljs.highlight(source, { language: 'tf' });
  assert.strictEqual(tfResult.language, 'tf', 'tf alias did not resolve correctly');
  assertContains(tfResult.value, 'hljs-keyword', 'tf alias highlight output');

  const hclResult = hljs.highlight(source, { language: 'hcl' });
  assert.strictEqual(hclResult.language, 'hcl', 'hcl alias did not resolve correctly');
  assertContains(hclResult.value, 'hljs-keyword', 'hcl alias highlight output');
}

function runIntegrationCheck() {
  const source = 'resource "aws_s3_bucket" "logs" { bucket = "example" }';
  const result = hljs.highlight(source, { language: 'terraform' });

  assertContains(result.value, 'hljs-keyword', 'integration highlight output');
  assertContains(result.value, 'hljs-attr', 'integration highlight output');
  assertContains(result.value, 'hljs-string', 'integration highlight output');
}

function runImportMethodChecks() {
  const scripts = [
    path.join(__dirname, 'integration-require.js'),
    path.join(__dirname, 'integration-import.mjs')
  ];

  for (const script of scripts) {
    const result = spawnSync(process.execPath, [script], {
      cwd: path.join(__dirname, '..'),
      encoding: 'utf8'
    });

    assert.strictEqual(
      result.status,
      0,
      `${path.basename(script)} failed:\n${result.stderr || result.stdout}`
    );
  }
}

function runSuite() {
  runExplicitHighlightChecks();
  runAutoDetectionChecks();
  runAliasChecks();
  runIntegrationCheck();
  runImportMethodChecks();

  console.log(`Validated ${FIXTURE_SPECS.length} Terraform fixtures.`);
  console.log('Explicit highlighting, auto-detection, aliases, import methods, and integration checks passed.');
}

function runAndReport() {
  try {
    console.clear();
    runSuite();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

function startWatchMode() {
  const watchedPaths = [fixturesDir, grammarPath];
  let timer = null;

  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      process.exitCode = 0;
      runAndReport();
    }, 100);
  };

  runAndReport();
  console.log('Watching Terraform grammar and fixtures for changes...');

  for (const watchedPath of watchedPaths) {
    fs.watch(watchedPath, schedule);
  }
}

if (process.argv.includes('--watch')) {
  startWatchMode();
} else {
  runSuite();
}