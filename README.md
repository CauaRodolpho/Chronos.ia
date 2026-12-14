# Chronos.ai

Educador financeiro experimental com formulário em etapas, diagnósticos com IA e histórico de simulações no navegador.

**Estado:** projeto de estudo publicado; dados persistidos localmente, sem backend próprio descrito nesta base.

[**Aplicação na Vercel**](https://chronosai-one.vercel.app/) · [Roadmap](ROADMAP.md) · [Padrão do README](docs/README_GUIDE.md) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![Interface do Chronos.ai com formulário de planejamento financeiro](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/chronos.webp)

## O projeto

A aplicação parte de um formulário sobre renda, gastos e metas para explorar a integração de interfaces React com respostas de IA. O objetivo de estudo é organizar entradas, estados assíncronos e resultados estruturados em uma experiência contínua.

O nome do repositório foi preservado. Esta base é de educação financeira; não é o organizador de produtividade descrito em versões anteriores de apresentações externas.

## Demonstração

Abra o [site publicado](https://chronosai-one.vercel.app/), percorra o formulário com valores fictícios e explore o resultado, o chat e o histórico. A geração depende da configuração e disponibilidade do provedor de IA.

Use dados fictícios durante a avaliação. Conteúdo gerado por IA pode conter erros e não deve ser apresentado como orientação financeira profissional.

## Funcionalidades

- Formulário em etapas para registrar o cenário financeiro.
- Solicitação de diagnóstico e plano de ação ao Google Gemini.
- Histórico de simulações salvo no `localStorage`, com reabertura e exclusão.
- Chat contextual a partir do diagnóstico.
- Temas claro e escuro e estados de carregamento e erro.

## Tecnologias e decisões

| Camada       | Tecnologia                   | Uso                                                    |
| ------------ | ---------------------------- | ------------------------------------------------------ |
| Interface    | React 19 e TypeScript        | Componentes, estado e contratos da interface.          |
| Navegação    | React Router                 | Telas de formulário, resultado e histórico.            |
| Estilos      | Tailwind CSS, Inter e Lucide | Tema e componentes visuais.                            |
| IA           | Google Gemini                | Respostas estruturadas para o diagnóstico e o chat.    |
| Persistência | LocalStorage                 | Histórico local, sem sincronização entre dispositivos. |
| Build        | Vite                         | Desenvolvimento e saída estática publicada na Vercel.  |

### Arquitetura

A interface coleta dados, solicita uma análise ao provedor e apresenta os resultados. O histórico permanece no navegador. A documentação anterior descreve uma base sem backend; mover a integração de IA para o servidor é uma prioridade antes de uso com credenciais e dados reais.

O código TypeScript não garante que uma resposta externa contenha JSON válido ou informações corretas. Tratamento de falhas e validação da resposta são aspectos distintos.

## Executar localmente

Utilize Node.js compatível com Vite 8 (22.12+ recomendado) e npm.

```bash
git clone https://github.com/CauaRodolpho/Chronos.ia.git
cd Chronos.ia
npm install
npm run dev
```

Abra o endereço informado pelo Vite, normalmente [localhost:5173](http://localhost:5173).

### Configuração da IA

Não foi localizado um `.env.example` na raiz consultada. Os scripts do projeto iniciam a interface, mas não garantem uma chamada de IA funcional sem a configuração do provedor. Não invente uma variável para contornar isso: confira o ponto de integração antes de configurar o ambiente.

Não coloque chaves privadas em código versionado ou em variáveis públicas do frontend. Um backend/proxy é necessário para manter uma credencial privada fora do navegador.

| Comando           | Finalidade                      |
| ----------------- | ------------------------------- |
| `npm run dev`     | Desenvolvimento com Vite.       |
| `npm run build`   | Verificação TypeScript e build. |
| `npm run lint`    | Análise estática.               |
| `npm run preview` | Preview da saída de produção.   |

## Organização do código

`src/` reúne a aplicação React e seus assets. Os comandos e dependências estão em `package.json`. A capa deste README mostra a interface publicada, hospedada junto aos assets do portfólio.

## Validação e limites

**Problema conhecido:** o card “Economia mensal necessária” usa a sobra de renda menos despesas/dívidas. Meta de R$ 120 em 12 meses exige R$ 10/mês; o exemplo com sobra de R$ 30 mostra R$ 30 nesse card. A correção C01 ainda está pendente.

Os scripts foram conferidos no manifest; não foi executada uma nova rodada de testes do aplicativo nesta revisão documental. Não há script de testes automatizados na raiz consultada.

- O histórico depende do armazenamento do navegador e pode ser perdido.
- Não existe sincronização de histórico entre dispositivos.
- Respostas dependem da disponibilidade e configuração do provedor.
- Uso com dados reais exige revisão da transmissão de informações e proteção de credenciais.
- A demonstração não equivale a aconselhamento financeiro ou produto auditado.

## Revisão e evolução

A revisão exploratória de 14/12/2026 verificou somente os fluxos descritos no [relatório](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md). O plano está em [ROADMAP.md](ROADMAP.md). Esta atualização documental não corrige as funcionalidades nem repete uma homologação completa. Mobile físico e integrações reais exigem evidência específica.

## Minha contribuição e aprendizados

O projeto deriva de uma base de curso. O histórico do repositório descreve como extensões a página de histórico e o chat contextual, com prática de formulários em etapas, persistência local e tratamento de estados assíncronos.

Crédito à professora [Michele Queiroz Ambrosio](https://www.linkedin.com/in/michelequeirozambrosio/) pela base didática e condução dos desafios. Essa referência foi preservada na padronização.

## Próximos passos

Primeiro corrigir os números; depois tornar a análise por IA previsível e documentar a integração.

A implementação está organizada em [ROADMAP.md](ROADMAP.md), com prioridades, dependências e critérios de aceite. Os itens permanecem pendentes até implementação e validação.

## Autor e uso

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
