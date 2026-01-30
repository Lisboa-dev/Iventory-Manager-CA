export class PhoneNumber {
  private constructor(private readonly _value: string) {}   
   get value() {return this._value; }

    static create(phoneNumber: string): PhoneNumber {  

        phoneNumber = this.normalize(phoneNumber);

        if(this.isValid(phoneNumber) === false){
            throw new Error('Invalid phone number format');
        }   
        return new PhoneNumber(phoneNumber);
    }
    static restore(phoneNumber: string): PhoneNumber {
        return new PhoneNumber(phoneNumber);
    }   
    static isValid(phoneNumber: string): boolean {
        const phoneRegex = /^\+[1-9]\d{1,14}$/;
        return phoneRegex.test(phoneNumber);
    }   
  
    equals(other: PhoneNumber): boolean { 
        return this._value === other._value;
    }   


    
  static fromString(raw: string): PhoneNumber {
    const normalized = this.normalize(raw);

    if (!this.isValid(normalized)) {
      throw new Error('Invalid phone number format');
    }

    return new PhoneNumber(normalized);
  }

  private static normalize(phone: string): string {
    let p = phone.trim();

    if (!p.startsWith('+')) {
      p = '+' + p;
    }

    return p;
  }

}