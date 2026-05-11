export default function(hljs) {
  const KEYWORDS = {
    keyword: [
      'resource',
      'data',
      'variable',
      'output',
      'locals',
      'module',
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
        };
    begin: /\$\{/,
        // String interpolation with variable/function references
        const STRING_INTERPOLATION = {
          scope: 'variable',
          begin: /\$\{/,
          end: /\}/,
          contains: [
            {
              scope: 'variable.language',
              match: /\b(?:self|each|count|local|module|data|resource|var)\b/,
              relevance: 10,
            },
            {
              scope: 'function',
              match: /\b(?:abs|abspath|alltrue|anytrue|base64decode|base64encode|base64gzip|bcrypt|can|ceil|chomp|chunklist|cidrhost|cidrnetmask|cidrsubnet|coalesce|coalescelist|compact|concat|contains|csvdecode|dirname|distinct|element|endswith|file|filebase64|filebase64sha256|filebase64sha512|fileexists|fileset|filesha1|filesha256|filesha512|flatten|floor|format|formatdate|formatlist|fromjson|fromlocaltime|getenv|glob|group|groupby|has|hashbase64|hashfile|htmlescape|indent|index|indexof|int|isempty|isnan|isinfinite|isnumber|isstring|islist|ismap|isobject|istrue|isfalse|isnull|join|jsonencode|jsondecode|keys|length|log|lookup|lower|ltrimstr|max|merge|min|mod|one|parseint|pow|pow10|product|range|reduce|regex|regexall|replace|reverse|round|rtrimstr|sensitive|setintersection|setproduct|setsubtract|setunion|sha1|sha256|sha512|signum|slice|sort|split|startswith|substr|sum|tolist|tomap|tonumber|toset|tostring|toupper|transpose|try|unique|upper|values|zipmap)\b/,
              relevance: 8,
            },
            {
              scope: 'operator',
              match: /[.*\[\]]/,
            },
            {
              scope: 'string',
              match: /"[^"]*"/,
            },
            {
              scope: 'number',
              match: /\b\d+(?:\.\d+)?\b/,
            },
          ],
        };
      },
        // Double-quoted strings with interpolation support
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
      },
        // Heredoc strings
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
      },
        // Numbers (integer and float)
        const NUMBER = {
          scope: 'number',
          match: /\b(?:\d+\.\d+|\d+)\b/,
        };
    end: /(?=\{|$)/,
        // Built-in function calls with parameter highlighting
        const FUNCTION_CALL = {
          scope: 'function',
          begin: /\b(?:abs|abspath|alltrue|anytrue|base64decode|base64encode|base64gzip|bcrypt|can|ceil|chomp|chunklist|cidrhost|cidrnetmask|cidrsubnet|coalesce|coalescelist|compact|concat|contains|csvdecode|dirname|distinct|element|endswith|file|filebase64|filebase64sha256|filebase64sha512|fileexists|fileset|filesha1|filesha256|filesha512|flatten|floor|format|formatdate|formatlist|fromjson|fromlocaltime|getenv|glob|group|groupby|has|hashbase64|hashfile|htmlescape|indent|index|indexof|int|isempty|isnan|isinfinite|isnumber|isstring|islist|ismap|isobject|istrue|isfalse|isnull|join|jsonencode|jsondecode|keys|length|log|lookup|lower|ltrimstr|max|merge|min|mod|one|parseint|pow|pow10|product|range|reduce|regex|regexall|replace|reverse|round|rtrimstr|sensitive|setintersection|setproduct|setsubtract|setunion|sha1|sha256|sha512|signum|slice|sort|split|startswith|substr|sum|tolist|tomap|tonumber|toset|tostring|toupper|transpose|try|unique|upper|values|zipmap)(?=\()/,
          relevance: 10,
        };
    scope: 'attr',
        // Attribute-value pairs (e.g., name = "value")
        const ATTRIBUTE_VALUE_PAIR = {
          match: /\b([a-z_][a-z0-9_]*)\s*=(?!=)/,
          scope: 'attr',
          relevance: 5,
        };
    end: /\}/,
        // Variable/data references (e.g., var.foo, data.aws_instance.example.id)
        const RESOURCE_REFERENCE = {
          scope: 'variable.language',
          match: /\b(?:var|local|module|data|resource|aws_|google_|azurerm_|kubernetes_|null_|random_|time_|tls_|vault_)\.[a-z_][a-z0-9_]*(?:\.[a-z_][a-z0-9_]*)*\b/i,
          relevance: 10,
        };
        contains: ['self'],
        // Block structures (resource, data, module, variable, output, etc.)
        const BLOCK = {
          scope: 'punctuation',
          begin: /\{/,
          end: /\}/,
          contains: [
            'self',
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
            DOUBLE_QUOTED_STRING,
            HEREDOC,
            NUMBER,
            FUNCTION_CALL,
            RESOURCE_REFERENCE,
            ATTRIBUTE_VALUE_PAIR,
            {
              scope: 'punctuation',
              match: /[=\[\]\(\),]/,
            },
            {
              scope: 'operator',
              match: /[+\-*/%<>=!&|?:~]/,
            },
            {
              scope: 'keyword',
              match: /\b(?:for_each|count|depends_on|lifecycle|sensitive|dynamic|moved|import)\b/,
              relevance: 8,
            },
          ],
        };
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
          return {
            name: 'Terraform',
            aliases: ['tf', 'hcl'],
            case_insensitive: false,
            relevance: 0,
            keywords: KEYWORDS,
            contains: [
              // Comments (single-line and multi-line)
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

              // Main block keyword declarations (resource, data, module, etc.)
              {
                scope: 'keyword',
                begin: /\b(terraform|provider|module|resource|data|variable|output|locals|dynamic|moved|import|backend)\b/,
                end: /(?=\{)/,
                relevance: 10,
                contains: [
                  {
                    scope: 'string',
                    begin: '"',
                    end: '"',
                    contains: [
                      {
                        scope: 'string.escape',
                        match: /\\./,
                      },
                    ],
                  },
                  {
                    scope: 'title',
                    match: /[a-z_][a-z0-9_-]*/i,
                  },
                ],
              },

              // Nested blocks
              BLOCK,

              // Strings
              DOUBLE_QUOTED_STRING,
              HEREDOC,

              // Numbers
              NUMBER,

              // Function calls
              FUNCTION_CALL,

              // Resource references (var.foo, data.aws_instance.example.id)
              RESOURCE_REFERENCE,

              // Attribute-value pairs
              ATTRIBUTE_VALUE_PAIR,

              // Keywords with high relevance for language detection
              {
                scope: 'keyword',
                match: /\b(?:for_each|count|depends_on|lifecycle|sensitive|dynamic|moved|import)\b/,
                relevance: 8,
              },

              // Variable prefix
              {
                scope: 'variable.language',
                match: /\b(?:var|local|module|data|resource)\b/,
                relevance: 5,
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

              // Generic identifiers
              {
                scope: 'variable',
                match: /\b[a-z_][a-z0-9_]*\b/i,
              },
            ],
          };
        }
      },
