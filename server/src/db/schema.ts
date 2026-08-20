/**
 * Único status inicial possível a partir da área do cliente é "analisar".
 * Os demais (aguardando_aprovacao, aprovado, recusado) são usados pela área
 * da artista, que ainda não foi implementada.
 *
 * A criação das tabelas em si roda em `db/client.ts`, logo após a conexão
 * ser aberta — veja o comentário lá para o porquê.
 */
export const STATUS_ORCAMENTO = [
  "analisar",
  "aguardando_aprovacao",
  "aprovado",
  "recusado",
] as const;
