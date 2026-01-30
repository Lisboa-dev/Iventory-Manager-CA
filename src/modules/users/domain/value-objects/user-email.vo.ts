export class Email {
  private constructor(private readonly _value: string) {}

  get value() {
    return this._value;
  }

  static create(raw: string): Email {
    const email = raw.toLowerCase().trim();

    if (!this.isValid(email)) {
      throw new Error('Invalid email format');
    }

    return new Email(email);
  }

  static restore(email: string): Email {
    // Confia na persistência
    return new Email(email);
  }

  static fromString(email: string): Email {
    return this.create(email);
  }

  static isValid(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }
}
