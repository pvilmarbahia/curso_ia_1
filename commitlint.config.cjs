const ISSUE_REFERENCE_PATTERN = /#\d+/;

module.exports = {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'issue-reference-required': (parsed) => {
          const message = [parsed.header, parsed.body, parsed.footer].filter(Boolean).join('\n');
          const hasIssueReference = ISSUE_REFERENCE_PATTERN.test(message);

          return [
            hasIssueReference,
            'commit message must include a GitHub issue reference like "Refs #123"',
          ];
        },
      },
    },
  ],
  rules: {
    'issue-reference-required': [2, 'always'],
  },
};
