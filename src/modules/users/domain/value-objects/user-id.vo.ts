// modules/users/domain/value-objects/user-id.vo.ts
export class UserId {
  private constructor(private readonly _value: string) {}

  get value() {return this._value; }

  static create(value?: string): UserId {
    return new UserId(value ?? crypto.randomUUID());
  }

  static fromString(value: string): UserId {
    if (!value) {
      throw new Error('UserId inválido');
    }
    return new UserId(value);
  }

  static restore(value: string): UserId {
    return new UserId(value);
  }

  equals(other: UserId): boolean {
    return this.value === other.value;
  }
}

