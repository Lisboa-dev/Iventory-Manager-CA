export class Password{

    private constructor(private readonly _value: string) {}
    get value() { return this._value }

    static create(password: string): Password {
        password = password.trim()
        
        if(this.isValid(password) === false){
            throw new Error('Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number.');
        }
        return new Password(password);
    }

    static restore(password: string): Password {
        return new Password(password);
    }
    static isValid(password: string): boolean {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
        return passwordRegex.test(password);
    }
    static isHashed(password: Password): boolean {
        const hashedRegex = /^\$2[ayb]\$.{56}$/;
        return hashedRegex.test(password._value);
    }
    equals(other: Password): boolean { 
        return this._value === other._value;
    }
    async hash(): Promise<Password> {
        const bcrypt = require('bcrypt');
        const saltRounds = 10;
        const hashed = await bcrypt.hash(this._value, saltRounds);
        return new Password(hashed);
    }
    
    }
  
