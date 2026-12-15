# Roadmap — Chronos.ai

**Base:** revisão exploratória de 14/12/2026 e leitura do código atual. **Estado:** parcialmente implementado; aceite integral ainda depende de homologação.

[Aplicação na Vercel](https://chronosai-one.vercel.app/) · [README](README.md) · [Padrão de documentação](docs/README_GUIDE.md) · [Revisão de origem](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md)

Primeiro corrigir os números; depois tornar a análise por IA previsível e documentar a integração.

## Prioridades e aceite

### C01 · P1 — Indicadores financeiros coerentes

- [ ] Implementação e validação pendentes.
- **Como implementar:** Separar sobra mensal e valor necessário para a meta em `src/utils/simulation.ts`; apresentar ambos em `src/pages/SimulationResultsPage.tsx` e passar os mesmos resultados ao contexto da IA.
- **Aceite:** Renda 50, custos 20, dívidas 0, meta 120 e prazo 12: disponível 30/mês e necessário 10/mês; testar prazo zero, déficit e arredondamento.
- **Dependências:** Nenhuma decisão externa.

### C02 · P1 — Descrições do produto alinhadas

- [ ] Implementação e validação pendentes.
- **Como implementar:** Atualizar o case e o resumo no portfólio para educação financeira; manter os créditos da base de curso.
- **Aceite:** README, card, modal e aplicação descrevem o mesmo produto.
- **Dependências:** Publicar também o ajuste no repositório do portfólio.

### C03 · P2 — IA com estados e recuperação

- [ ] Implementação e validação pendentes.
- **Como implementar:** Revisar `src/services/aiService.ts` e o componente de insights: timeout, erro legível, retry explícito, cancelamento ao sair e resultado determinístico antes da IA.
- **Aceite:** Simular resposta lenta, rede indisponível e JSON inválido; a página continua utilizável e não mantém loading infinito.
- **Dependências:** Conferir provedor, cota e ambiente de teste; não expor credenciais.

### C04 · P2 — Entrada monetária e histórico

- [ ] Implementação e validação pendentes.
- **Como implementar:** Documentar a máscara e testar digitação, colagem, decimais, voltar etapas e restauração de histórico corrompido.
- **Aceite:** Valores apresentados antes e depois da simulação são iguais; dados locais inválidos não quebram a página.
- **Dependências:** Sem dados financeiros reais nos testes.

### C05 · P2 — Integração de IA reproduzível

- [ ] Implementação e validação pendentes.
- **Como implementar:** Mapear a origem atual da chamada, definir contrato e configuração sem segredos; se houver credencial privada no cliente, mover a chamada para API com limites e validação.
- **Aceite:** Outra pessoa inicia a interface com as instruções; chamadas externas e tratamento dos dados estão documentados.
- **Dependências:** Escolha do serviço/ambiente de API após confirmar a arquitetura atual.

### C06 · P2 — Homologação do fluxo completo

- [ ] Implementação e validação pendentes.
- **Como implementar:** Adicionar testes para cálculos e histórico; repetir formulário → resultado → histórico → reabertura e revisar mobile/teclado.
- **Aceite:** Caso C01 coberto automaticamente; fluxo completo e matriz responsiva registrados com evidências.
- **Dependências:** Teste em aparelho físico para encerrar validação móvel.

## Como vamos implementar

1. Reproduzir o problema na versão publicada e registrar entrada, resultado atual e resultado esperado.
2. Abrir uma branch curta por grupo de mudanças, por exemplo `fix/ID-descricao`, a partir da main atual. Evitar misturar várias aplicações em uma correção.
3. Alterar a fonte da regra antes de ajustar só o texto visual; incluir teste de regressão quando houver cálculo, permissão, contrato ou persistência.
4. Executar os comandos existentes do projeto e o cenário manual da tarefa; usar dados sintéticos e ambiente separado para operações persistentes.
5. Revisar o diff, publicar preview quando disponível e validar o fluxo. Após integração, aguardar deploy e executar smoke no endereço publicado.
6. Atualizar este roadmap e o README com evidência: commit/PR, comandos/resultados, ambiente e data. Manter pendente o que depende de operação externa ou teste real.

### Critério comum de conclusão

Uma tarefa só fica concluída com comportamento aceito, verificação correspondente e documentação atualizada. Build verde sozinho não comprova integração, entrega de e-mail, segurança ou acessibilidade.

Matriz de interface planejada: 320, 390, 768, 1024 e 1440 pixels; teclado, foco, zoom, temas existentes e movimento reduzido. Testar também teclado virtual/toque em dispositivo físico. Não registrar essa matriz como aprovada antes de executá-la.

## Sequência

- **Etapa 1:** regras e consistência — tarefas P1 e dependências que impedem resultado correto.
- **Etapa 2:** experiência e resiliência — tarefas P2 de fluxo, conteúdo e falhas externas.
- **Etapa 3:** homologação — testes completos, acessibilidade, mobile físico e evidências.

Não há prazo fechado nem tarefas de aplicativo concluídas por esta atualização documental. A estimativa deve ser feita após reproduzir o cenário e conferir dependências.

## Comandos de validação

`npm run lint` e `npm run build`. Ainda não existe script `test`; adicioná-lo junto aos testes de regras financeiras.

Os comandos foram conferidos nos manifests. Esta rodada documental não executou novamente builds e suítes de todas as aplicações.

## Execução de 14/12/2026

Cálculo necessário/disponível separado; centavos; restauração dos campos ao voltar; histórico inválido tolerado; chave retirada do cliente e proxy com validação/timeout; erro recuperável.

11 testes, lint e build. Navegador: 50−20=30 disponíveis; meta120/12=10 necessários; histórico abre.

Endpoint de IA precisa ser validado após deploy com a chave de servidor; cotas distribuídas e aparelho físico pendentes.

Os itens sem aceite integral permanecem abertos. Evidências em `docs/IMPLEMENTATION-2026-12-14.md`.
