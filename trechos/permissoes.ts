// Trecho resumido do Clube360, para apresentação. Não roda sozinho.
//
// Permissões negadas por padrão: cada rota declara uma ação com permitir('ACAO').
// Ação fora da tabela derruba o servidor ao iniciar, então nenhuma rota fica aberta por esquecimento.

type Perfil = 'ADMIN' | 'GERENTE' | 'OPERADOR';
type Modulo = 'PORTARIA' | 'BAR';

// Módulos que liberam a ação ao OPERADOR. Lista vazia: só a gestão.
const MATRIZ = {
  REGISTRAR_ENTRADA: ['PORTARIA'],
  VER_ENTRADAS_ATIVAS: ['PORTARIA', 'BAR'],
  LANCAR_ITEM: ['BAR'],
  ESTORNAR_PAGAMENTO: [],
  // ... demais ações
} as const satisfies Record<string, readonly Modulo[]>;

type Acao = keyof typeof MATRIZ;

export function podeExecutar(usuario: { perfil: Perfil; modulos: readonly Modulo[] }, acao: Acao): boolean {
  const modulosDaAcao: readonly Modulo[] | undefined = MATRIZ[acao];
  if (!modulosDaAcao) return false;
  if (usuario.perfil === 'ADMIN' || usuario.perfil === 'GERENTE') return true;
  if (usuario.perfil !== 'OPERADOR') return false;
  return modulosDaAcao.some((m) => usuario.modulos.includes(m));
}

export function permitir(acao: Acao) {
  if (!MATRIZ[acao]) throw new Error(`Ação sem regra na matriz de permissões: ${acao}`);
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.usuario) return res.status(401).json({ error: 'Não autenticado' });
    if (!podeExecutar(req.usuario, acao)) {
      void registrarNegacao(req, acao); // auditoria: a resposta não espera
      return res.status(403).json({ error: 'Sem permissão para esta ação' });
    }
    return next();
  };
}
