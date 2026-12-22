# agent-type-label

Mod do [Claude Code](https://claude.com/claude-code) que destaca na conversa cada subagente acionado e mostra o tipo dele antes da descrição da tarefa, inclusive no **Agent map** do VS Code.

## O que muda

**Na conversa:** uma faixa verde aparece acima da chamada assim que o Claude aciona um agente, e continua ali depois que ele termina:

```
▶ Agente acionado: Explore · Mapear rotas da API
```

**Na descrição da tarefa:** o tipo do agente vem primeiro.

| Sem o mod | Com o mod |
| --- | --- |
| Mapear rotas da API | [Explore] Mapear rotas da API |
| Corrigir testes | [general-purpose] Corrigir testes |
| Atualizar dependências | [meu-agente] Atualizar dependências |

É útil para quem tem agentes próprios e quer conferir qual deles o Claude acionou. O tipo vem do próprio Claude Code, então não é preciso mudar o `CLAUDE.md` nem gastar contexto com instruções.

## Requisitos

Claude Code com suporte a mods. Testado na versão 2.1.354, no Windows.

## Instalação

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install agent-type-label --marketplace vitorpadovan/AgentMod
```

Ou direto no shell:

```sh
claude plugin install agent-type-label --marketplace vitorpadovan/AgentMod
```

Depois, abra uma nova conversa. A instalação vale para o seu usuário, em todos os projetos, e não há nada para configurar.

## Limitações

- Só recebem o rótulo os agentes iniciados com o mod ativo.
- A faixa não aparece em chamadas que terminam com erro, como as recusadas, nem para agentes acionados por outros agentes ou por workflows.
- Com o Focus view do VS Code ligado, a faixa fica dentro do grupo recolhido de ferramentas.
- Ao reabrir uma conversa no VS Code, o Agent map é remontado com as descrições originais, sem o rótulo.
- Agentes de workflow e agentes retomados não mudam, pois o Claude Code não permite alterar a descrição deles.

## Atualizar e remover

```sh
claude plugin marketplace update claude-agent-mod
claude plugin update agent-type-label@claude-agent-mod

claude plugin uninstall agent-type-label@claude-agent-mod
```

## Privacidade

O mod altera apenas a descrição da tarefa e o desenho da chamada na conversa. Ele não muda o prompt do agente, não acessa a rede e não lê nem grava arquivos.

## Desenvolvimento

Para instalar a partir de uma cópia local:

```sh
git clone https://github.com/vitorpadovan/AgentMod.git
cd AgentMod
claude plugin install agent-type-label --marketplace .
```

Antes de enviar uma mudança:

```sh
claude plugin validate .
claude plugin test .
```

| Arquivo | Responsabilidade |
| --- | --- |
| `hooks/label.ts` | Formato do rótulo e quais agentes o recebem |
| `hooks/call.ts` | Leitura do tipo e da descrição na chamada do agente |
| `hooks/register.tsx` | Ligação com os eventos do Claude Code e desenho da faixa |

Contribuições são bem-vindas por issue ou pull request.

## Licença

[MIT](LICENSE)
