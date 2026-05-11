function terraform(hljs) {
  const BUILT_INS = [
    'abs',
    'abspath',
    'alltrue',
    'anytrue',
    'base64decode',
    'base64encode',
    'base64gzip',
    'bcrypt',
    'can',
    'ceil',
    'chomp',
    'chunklist',
    'cidrhost',
    'cidrnetmask',
    'cidrsubnet',
    'coalesce',
    'coalescelist',
    'compact',
    'concat',
    'contains',
    'csvdecode',
    'dirname',
    'distinct',
    'element',
    'endswith',
    'file',
    'filebase64',
    'filebase64sha256',
    'filebase64sha512',
    'fileexists',
    'fileset',
    'filesha1',
    'filesha256',
    'filesha512',
    'flatten',
    'floor',
    'format',
    'formatdate',
    'formatlist',
    'fromjson',
    'getenv',
    'indent',
    'index',
    'join',
    'jsondecode',
    'jsonencode',
    'keys',
    'length',
    'lookup',
    'lower',
    'max',
    'merge',
    'min',
    'parseint',
    'pow',
    'range',
    'reduce',
    'regex',
    'regexall',
    'replace',
    'reverse',
    'setintersection',
    'setproduct',
    'setsubtract',
    'setunion',
    'sha1',
    'sha256',
    'sha512',
    'signum',
    'slice',
    'sort',
    'split',
    'startswith',
    'strcontains',
    'substr',
    'sum',
    'timestamp',
    'title',
    'tolist',
    'tomap',
    'tonumber',
    'toset',
    'tostring',
    'transpose',
    'trimspace',
    'trimprefix',
    'trimsuffix',
    'try',
    'upper',
    'urlencode',
    'uuid',
    'values',
    'yamldecode',
    'yamlencode',
    'zipmap'
  ];

  const KEYWORDS = {
    $pattern: /[A-Za-z_][0-9A-Za-z_-]*/,
    keyword: [
      'check',
      'data',
      'dynamic',
      'import',
      'locals',
      'module',
      'moved',
      'output',
      'provider',
      'removed',
      'resource',
      'run',
      'terraform',
      'variable'
    ],
    literal: ['false', 'null', 'true'],
    type: ['any', 'bool', 'list', 'map', 'number', 'object', 'set', 'string', 'tuple'],
    built_in: BUILT_INS,
    _relevance_only: [
      'count',
      'depends_on',
      'for_each',
      'lifecycle',
      'provisioner',
      'required_providers',
      'required_version'
    ]
  };

  const COMMENT_MODES = [
    hljs.HASH_COMMENT_MODE,
    hljs.C_LINE_COMMENT_MODE,
    hljs.COMMENT('/\\*', '\\*/')
  ];

  const NUMBER = {
    scope: 'number',
    variants: [
      { begin: /\b\d[\d_]*\.[\d_]+(?:[eE][+-]?\d+)?\b/ },
      { begin: /\b\d[\d_]*(?:[eE][+-]?\d+)?\b/ }
    ],
    relevance: 0
  };

  const REFERENCE_PREFIX = {
    scope: 'variable.language',
    match: /\b(?:count|data|each|local|module|path|self|terraform|var)\b/,
    relevance: 8
  };

  const INTERPOLATION = {
    scope: 'subst',
    begin: /\$\{/,
    end: /\}/,
    keywords: KEYWORDS,
    contains: [
      REFERENCE_PREFIX,
      NUMBER,
      {
        scope: 'function',
        begin: /\b[A-Za-z_][0-9A-Za-z_]*\s*(?=\()/,
        relevance: 0
      }
    ].concat(COMMENT_MODES)
  };

  const QUOTED_STRING = {
    scope: 'string',
    begin: /"/,
    end: /"/,
    contains: [hljs.BACKSLASH_ESCAPE, INTERPOLATION]
  };

  const HEREDOC = {
    scope: 'string',
    begin: /<<-?[A-Za-z_][0-9A-Za-z_]*/,
    end: /^[ \t]*[A-Za-z_][0-9A-Za-z_]*$/,
    contains: [INTERPOLATION],
    relevance: 10
  };

  const FUNCTION_CALL = {
    scope: 'function',
    begin: /\b[A-Za-z_][0-9A-Za-z_]*\s*(?=\()/,
    relevance: 0
  };

  const ATTRIBUTE = {
    scope: 'attr',
    match: /\b[A-Za-z_][0-9A-Za-z_-]*(?=\s*=)/,
    relevance: 0
  };

  const BLOCK_HEADER = {
    begin: /\b(?:check|data|dynamic|import|locals|module|moved|output|provider|removed|resource|run|terraform|variable)\b/,
    end: /\{/,
    excludeEnd: true,
    keywords: KEYWORDS,
    relevance: 10,
    contains: [
      {
        scope: 'title',
        begin: /"/,
        end: /"/,
        contains: [hljs.BACKSLASH_ESCAPE]
      },
      {
        scope: 'title',
        match: /\b[A-Za-z_][0-9A-Za-z_-]*\b/,
        relevance: 0
      }
    ]
  };

  const OBJECT = {
    begin: /\{/,
    end: /\}/,
    contains: [
      'self',
      ATTRIBUTE,
      FUNCTION_CALL,
      REFERENCE_PREFIX,
      QUOTED_STRING,
      HEREDOC,
      NUMBER,
      INTERPOLATION,
      {
        scope: 'operator',
        match: /=>|==|!=|>=|<=|&&|\|\||[+\-*/%?:.=<>]/,
        relevance: 0
      },
      {
        scope: 'punctuation',
        match: /[\[\](),]/,
        relevance: 0
      }
    ].concat(COMMENT_MODES)
  };

  return {
    name: 'Terraform',
    aliases: ['tf', 'hcl'],
    keywords: KEYWORDS,
    contains: [
      BLOCK_HEADER,
      ATTRIBUTE,
      FUNCTION_CALL,
      REFERENCE_PREFIX,
      QUOTED_STRING,
      HEREDOC,
      NUMBER,
      OBJECT,
      {
        scope: 'operator',
        match: /=>|==|!=|>=|<=|&&|\|\||[+\-*/%?:.=<>]/,
        relevance: 0
      },
      {
        scope: 'punctuation',
        match: /[\[\](),]/,
        relevance: 0
      }
    ].concat(COMMENT_MODES)
  };
}

module.exports = terraform;
module.exports.default = terraform;
