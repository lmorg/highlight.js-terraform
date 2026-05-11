export default function(hljs) {
  const KEYWORDS = {
    keyword: [
      'resource',
      'data',
      'variable',
      'output',
      'locals',
      'module',
      'terraform',
      'provider',
      'backend',
      'required_providers',
      'required_version',
      'dynamic',
      'moved',
      'import',
    ],
    type: [
      'string',
      'number',
      'bool',
      'list',
      'map',
      'object',
      'tuple',
      'set',
      'any',
    ],
    literal: [
      'true',
      'false',
      'null',
    ],
    built_in: [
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
      'fromlocaltime',
      'getenv',
      'glob',
      'group',
      'groupby',
      'has',
      'hashbase64',
      'hashfile',
      'hashicorp',
      'htmlescape',
      'indent',
      'index',
      'indexof',
      'int',
      'isempty',
      'isnan',
      'isinfinite',
      'isnumber',
      'isstring',
      'islist',
      'ismap',
      'isobject',
      'istrue',
      'isfalse',
      'isnull',
      'join',
      'jsoncode',
      'jsonencode',
      'jsondecode',
      'keys',
      'keysvalues',
      'length',
      'lexicographically',
      'local',
      'log',
      'lookup',
      'lower',
      'ltrimstr',
      'max',
      'maxdays',
      'merge',
      'meshblock',
      'min',
      'mindays',
      'mod',
      'mount',
      'mysql_escape',
      'netmask',
      'notnull',
      'one',
      'parseint',
      'partition',
      'path',
      'pathexpand',
      'planfile',
      'pow',
      'pow10',
      'product',
      'range',
      'reduce',
      'regex',
      'regexall',
      'replace',
      'replicate',
      'reverse',
      'reversebits',
      'reversepow2',
      'round',
      'rtrimstr',
      'run',
      'sensitive',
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
      'splitter',
      'startswith',
      'strcontains',
      'strrev',
      'substr',
      'sum',
      'sumproduct',
      'testmatch',
      'timeadd',
      'timecmp',
      'timeonly',
      'timestamp',
      'timesub',
      'titleize',
      'todate',
      'todateonly',
      'tolist',
      'tomap',
      'tonumber',
      'toset',
      'tostring',
      'totitlecase',
      'toupper',
      'trace',
      'transpose',
      'try',
      'trimprefix',
      'trimsuffix',
      'trimspace',
      'true',
      'try',
      'try',
      'unique',
      'uniqueby',
      'upper',
      'values',
      'vault',
      'zipmap',
    ],
  };

  const BLOCK_LABELS = {
    scope: 'title',
    match: /(?<=^\s*(?:resource|data|module|variable|output|provider|terraform|locals|moved|import|dynamic)\s+)["']?[\w-]+["']?/m,
    relevance: 10,
  };

  const STRING_INTERPOLATION = {
    scope: 'variable',
    begin: /\$\{/,
    end: /\}/,
    contains: [
      {
        scope: 'variable.language',
        match: /\b(?:self|each|count|local|module|data|resource|var|aws_|google_|azurerm_)\b/,
      },
      {
        scope: 'operator',
        match: /[.*\[\]]/,
      },
    ],
  };

  const DOUBLE_QUOTED_STRING = {
    scope: 'string',
    begin: '"',
    end: '"',
    contains: [
      {
        scope: 'string.escape',
        match: /\\./,
      },
      STRING_INTERPOLATION,
    ],
  };

  const HEREDOC = {
    scope: 'string',
    begin: /<<-?([A-Z_][A-Z0-9_]*)/,
    end: /^\s*\1$/m,
    contains: [
      {
        scope: 'string.escape',
        match: /\\./,
      },
      STRING_INTERPOLATION,
    ],
  };

  const NUMBER = {
    scope: 'number',
    match: /\b(?:\d+\.\d+|\d+)\b/,
  };

  const TERRAFORM_BLOCK = {
    scope: 'keyword',
    begin: /\b(terraform|provider|module|resource|data|variable|output|locals|dynamic|moved|import)\b/,
    end: /(?=\{|$)/,
    relevance: 10,
  };

  const ATTRIBUTE_ASSIGNMENT = {
    scope: 'attr',
    match: /\b[a-z_][a-z0-9_]*(?=\s*=)/,
  };

  const BLOCK = {
    scope: 'punctuation',
    begin: /\{/,
    end: /\}/,
    contains: [
      'self',
      hljs.C_LINE_COMMENT_MODE,
      hljs.COMMENT('/\\*', '\\*/', {
        contains: ['self'],
      }),
      DOUBLE_QUOTED_STRING,
      HEREDOC,
      NUMBER,
      TERRAFORM_BLOCK,
      ATTRIBUTE_ASSIGNMENT,
      {
        scope: 'punctuation',
        match: /[=\[\]\(\),]/,
      },
      {
        scope: 'operator',
        match: /[+\-*/%<>=!&|?:~]/,
      },
    ],
  };

  return {
    name: 'Terraform',
    aliases: ['tf', 'hcl'],
    case_insensitive: false,
    relevance: 0,
    keywords: KEYWORDS,
    contains: [
      // Comments
      hljs.HASH_COMMENT_MODE,
      {
        scope: 'comment',
        begin: /\/\//,
        end: /$/,
      },
      hljs.COMMENT('/\\*', '\\*/', {
        contains: [
          {
            scope: 'doc',
            match: /@\w+/,
          },
        ],
      }),

      // Blocks
      BLOCK,

      // Strings
      DOUBLE_QUOTED_STRING,
      HEREDOC,

      // Numbers
      NUMBER,

      // Keywords
      {
        scope: 'keyword',
        begin: /\b(for_each|count|depends_on|lifecycle|sensitive|dynamic|moved|import)\b/,
        relevance: 10,
      },

      // Built-in functions
      {
        scope: 'function',
        begin: /\b(?:file|merge|concat|jsonencode|length|keys|values|lookup|element|index|range|flatten|compact|distinct|sort|reverse|contains|startswith|endswith|split|join|replace|regex|regexall|base64encode|base64decode|upper|lower|reverse|substr|strrev|strlen|tostring|tonumber|tolist|tomap|toset|try|can|each|self|count|var|local|module|data|resource)\s*\(/,
        end: /\(/,
        returnEnd: true,
        relevance: 10,
      },

      // Resource/Data/Module/Variable references
      {
        scope: 'variable.language',
        match: /\b(?:var|local|module|data|resource|aws_|google_|azurerm_|kubernetes_|null_|random_|time_|tls_|vault_)\b/,
      },

      // Operators
      {
        scope: 'operator',
        match: /[+\-*/%<>=!&|?:~]/,
      },

      // Punctuation
      {
        scope: 'punctuation',
        match: /[{}\[\](),=.]/,
      },

      // Identifiers
      {
        scope: 'variable',
        match: /\b[a-z_][a-z0-9_]*\b/i,
      },
    ],
  };
}
