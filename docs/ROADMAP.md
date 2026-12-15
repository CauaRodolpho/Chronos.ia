# Próximos passos do Chronos.ai

O Chronos.ai é um projeto de estudo em educação financeira que combina formulários React, cálculos determinísticos e integração com IA para explorar cenários de renda, despesas e metas.

Esta página apresenta a evolução planejada do projeto. **Os recursos listados abaixo ainda não estão implementados.**

## Base atual

- Formulário em etapas e cálculos que distinguem o valor disponível por mês da economia necessária para a meta.
- Diagnóstico e chat contextual com Google Gemini, acessado por uma função de servidor na Vercel.
- Validação da estrutura da resposta, limite de tempo e tratamento de falhas da integração.
- Histórico no navegador, com reabertura e exclusão de simulações.
- Temas claro e escuro, paleta centralizada e testes de cálculos, armazenamento e contrato do proxy de IA.

## Evolução planejada

| Foco | Próxima entrega | Por que evoluir |
| --- | --- | --- |
| Confiabilidade da IA | Ampliar testes de coerência entre o diagnóstico e os cálculos, incluindo respostas incompletas ou contraditórias | Evitar que um JSON válido seja confundido com uma análise correta. |
| Proteção operacional | Cotas compartilhadas entre instâncias e acompanhamento de consumo e falhas | Controlar abuso, custos e indisponibilidade do provedor. |
| Experiência | Revisão do formulário, acessibilidade e validação em dispositivos físicos | Tornar o preenchimento e a leitura dos resultados mais claros em diferentes condições de uso. |
| Controle do histórico | Exportação e importação validadas de simulações, com indicação dos limites do armazenamento local | Permitir guardar os próprios cenários sem depender apenas do navegador atual. |
| Comparação de cenários | Comparar metas, prazos e valores disponíveis com resultados calculados pela aplicação | Ajudar a compreender o impacto de mudanças sem depender de uma nova resposta de IA. |

## Critério de evolução

A prioridade é reforçar a confiabilidade da integração e a proteção operacional antes de ampliar as funcionalidades. Cada entrega deverá incluir testes de sucesso e falha, validação no navegador e atualização da documentação.

Os cálculos devem continuar disponíveis quando o provedor de IA falhar. Informações numéricas da aplicação e interpretações geradas por IA devem permanecer claramente identificadas.

O histórico atual é local, sem sincronização entre dispositivos. Renda, despesas e meta são enviados ao provedor quando a análise é solicitada; qualquer ampliação do uso deverá considerar privacidade e minimização de dados. O projeto é educacional e não substitui orientação financeira profissional.
