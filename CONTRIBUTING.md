# Como contribuir

1. Abra uma issue descrevendo a dor real ou o caso de prompt escondido que escapou.
2. Rode `npm run check` antes de propor mudança: lint, testes, fuzz, mutação, frescor e orçamento precisam passar.
3. Regra nova entra com teste adversarial, entrada no README e no modelo de ameaça.
4. Português do Brasil impecável, sem travessão. "IA Aplicada" por extenso.
5. Nada de dependência nova sem justificar: o produto nasceu sem dependência de runtime.

## Mensagens de commit

Conventional Commits em português: `feat:`, `fix:`, `docs:`,
`test:`, `refactor:`, `chore:` e `perf:`, com escopo quando ajudar,
por exemplo `fix(interface): foco visível no botão principal`.
Mudança que quebra compatibilidade marca `!` e explica no corpo.
Refatoração de comportamento existente nasce protegida por teste de
caracterização que fixa o comportamento atual antes da mudança.
