// core/errors/UniqueConstraintError.ts
export class UniqueConstraintError extends Error {
  constructor(public readonly field: string) {
    super(`Já existe um registro com este ${field}`);
    this.name = 'UniqueConstraintError';
  }
}
