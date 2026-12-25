# Clube360

Sistema de gestão para um clube campestre: sócios, visitantes, controle de entrada e saída, comandas do bar,
mensalidades, financeiro e catraca com reconhecimento facial. Funciona na rede local, sem depender da internet.

> **Este repositório é uma apresentação do projeto.** O código completo é privado. Aqui estão as telas, a arquitetura
> e dois trechos de código. Todos os nomes e valores dos prints são fictícios.

![Dashboard](prints/dashboard.png)

**Situação:** em preparação para implantação. A integração com a catraca foi testada com um simulador, ainda não com o
aparelho real.

## Telas

### Bar e comandas
Lançamento e impressão de pedidos, pagamento dividido, fiado e estorno.

![Bar e comandas](prints/bar.png)

### Entrada e saída
Quem está no clube agora, com sócios, dependentes e visitantes ligados a um sócio responsável.

![Entrada e saída](prints/entrada-saida.png)

### Financeiro
Arrecadação do bar e das mensalidades por período e por forma de pagamento.

![Financeiro](prints/financeiro.png)

<details>
<summary><b>Ver mais telas</b> (sócios, mensalidades, relatórios, catraca, usuários, tema escuro e login)</summary>

**Sócios e dependentes**
![Sócios](prints/associados.png)

**Mensalidades**
![Mensalidades](prints/mensalidades.png)

**Relatórios, com impressão e PDF**
![Relatórios](prints/relatorios.png)

**Passagens pela catraca**
![Catraca](prints/catraca.png)

**Usuários e permissões**
![Usuários](prints/usuarios.png)

**Tema escuro**
![Dashboard no tema escuro](prints/dashboard-escuro.png)

**Login**
![Login](prints/login.png)

</details>

## Arquitetura

```mermaid
flowchart LR
  A["App desktop<br/>React + Tauri"] -->|API REST| B["Servidor<br/>Node.js + Express"]
  B -->|Prisma| C[("PostgreSQL")]
  D["Catraca facial"] <--> E["Ponte da catraca<br/>serviço separado"]
  E <--> B
  B --> F["Impressora térmica"]
```

| Parte | Tecnologias |
| --- | --- |
| App | React, TypeScript, Vite, TanStack Query, Tailwind CSS, Tauri 2 |
| Servidor | Node.js, Express, TypeScript, Prisma, Zod, JWT |
| Banco | PostgreSQL |
| Catraca | Serviço em Node.js sem dependências de execução, com simulador do aparelho |
| Instalação | PowerShell, com backup diário automático |

## Decisões técnicas

- **Permissões negadas por padrão.** Cada rota declara uma ação, e cada ação precisa estar em uma tabela única. Se
  faltar, o servidor nem inicia. [Ver trecho](trechos/permissoes.ts)
- **A catraca não abre duas vezes pela mesma liberação.** A liberação é gravada em disco antes de acionar o aparelho,
  mesmo que o serviço reinicie. [Ver trecho](trechos/liberacao-unica.ts)
- **O clube não para se o servidor cair.** A catraca decide sozinha, e as passagens entram depois, marcadas para
  conferência.
- **Operações sensíveis deixam rastro.** Estornos, reaberturas e retirada de itens exigem motivo e registram o autor.

## Testes

885 testes automatizados: 853 no servidor e 32 na ponte da catraca, incluindo o simulador e a ponte funcionando juntos.

## Autor

**Igor Nogueira Goulart** · [LinkedIn](https://www.linkedin.com/in/igor-nogueira-goulart-779962293/) ·
[GitHub](https://github.com/Igorgouulart)

Desenvolvido com apoio de IA (Claude Code). Posso apresentar o sistema e o código completo em uma conversa.

## Direitos

© 2026 Igor Nogueira Goulart. Todos os direitos reservados. Veja [LICENSE](LICENSE).
