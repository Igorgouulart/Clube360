// Trecho resumido do Clube360, para apresentação. Não roda sozinho.
//
// A liberação é gravada em disco ANTES de acionar a catraca. Se o serviço reiniciar logo depois, ele sabe que
// aquela liberação já foi usada e não abre de novo. Se a gravação falhar, a catraca não é acionada.

export class Executadas {
  private ids = new Map<string, number>();

  constructor(private readonly arquivo: string) {
    // ... carrega do disco as liberações recentes
  }

  tem(id: string) {
    return this.ids.has(id);
  }

  registrar(id: string) {
    this.ids.set(id, Date.now());
    const temporario = `${this.arquivo}.tmp`;
    const fd = openSync(temporario, 'w');
    try {
      writeSync(fd, JSON.stringify(Object.fromEntries(this.ids)));
      fsyncSync(fd); // queda de energia não deixa o arquivo vazio
    } finally {
      closeSync(fd);
    }
    renameSync(temporario, this.arquivo); // troca atômica
  }
}
