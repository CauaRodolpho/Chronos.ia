# Chronos.ai

Educador financeiro experimental com formulário em etapas, diagnósticos com IA e histórico de simulações no navegador.

**Estado:** projeto de estudo publicado; histórico local e integração de IA por função de servidor na Vercel.

[**Aplicação na Vercel**](https://chronosai-one.vercel.app/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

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

A interface calcula o disponível mensal e o necessário para a meta antes de solicitar uma análise. A função Vercel `api/ai.mjs` chama o provedor no servidor; o histórico permanece no navegador. O cliente valida a estrutura da análise e permite tentar novamente em caso de falha.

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

Copie `.env.example` para um arquivo local ignorado e configure `GEMINI_API_KEY` no servidor. `GEMINI_MODEL` é opcional. Para executar frontend e função juntos, use `vercel dev`; `npm run dev` executa somente a interface. Na Vercel, configure a chave no ambiente da função e publique novamente. A compatibilidade com a antiga variável `VITE_GEMINI_API_KEY` existe apenas na função durante a migração; prefira a variável privada e rotacione qualquer chave que já tenha sido publicada em um bundle.

A API aceita apenas POST com origem permitida, limita tamanho, tempo e tentativas por IP na instância. O limite em memória não é uma proteção distribuída contra abuso: antes de ampliar uso público, configure cotas e proteção na plataforma. Renda, despesas e meta são enviados ao provedor quando a análise é solicitada; evite dados financeiros pessoais na demonstração.

| Comando           | Finalidade                      |
| ----------------- | ------------------------------- |
| `npm run dev`     | Desenvolvimento com Vite.       |
| `npm run build`   | Verificação TypeScript e build. |
| `npm run lint`    | Análise estática.               |
| `npm run preview` | Preview da saída de produção.   |

## Organização do código

`src/` reúne a aplicação React e seus assets. Os comandos e dependências estão em `package.json`. A capa deste README mostra a interface publicada, hospedada junto aos assets do portfólio.

## Validação e limites

Os resultados distinguem o valor necessário para a meta do saldo mensal disponível. Cálculos, arredondamento, histórico inválido e contrato do proxy têm testes automatizados (`npm test`), sem depender do provedor ao vivo.

`npm test`, `npm run lint` e `npm run build` são as verificações locais. Testes do proxy usam respostas simuladas; não comprovam disponibilidade ou qualidade das recomendações do provedor.

- O histórico depende do armazenamento do navegador e pode ser perdido.
- Não existe sincronização de histórico entre dispositivos.
- Respostas dependem da disponibilidade e configuração do provedor.
- Uso com dados reais exige revisão da transmissão de informações e proteção de credenciais.
- A demonstração não equivale a aconselhamento financeiro ou produto auditado.

## Minha contribuição e aprendizados

O projeto deriva de uma base de curso. O histórico do repositório descreve como extensões a página de histórico e o chat contextual, com prática de formulários em etapas, persistência local e tratamento de estados assíncronos.

Crédito à professora [Michele Queiroz Ambrosio](https://www.linkedin.com/in/michelequeirozambrosio/) pela base didática e condução dos desafios. Essa referência foi preservada na padronização.

## Próximos passos

Os [próximos passos do projeto](docs/ROADMAP.md) priorizam confiabilidade da IA, proteção operacional e clareza da experiência. O documento distingue a base atual dos recursos planejados.

## Autor e uso

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
