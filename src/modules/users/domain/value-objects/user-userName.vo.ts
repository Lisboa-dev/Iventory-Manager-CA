export class UserName{
   private constructor(private readonly _value: string) {}

    get value() { return this._value }

    static create(name: string): UserName {  
        
        name = name.trim();

        if(this.isValid(name) === false){
            throw new Error('Invalid UserName format');
        }

        return new UserName(name);
    }
   
    static restore(name: string): UserName {

        
        name = name.trim();

        if(this.isValid(name) === false){
            throw new Error('Invalid userName format');
        }

        return new UserName(name);
    }

    static isValid(name: string): boolean {
        const nameRegex = /\w{8,20}/;
        return nameRegex.test(name);
    }

    static fromString(name: string): UserName {
        if (!this.isValid(name)) {
            throw new Error('Invalid UserName format');
        }
        return new UserName(name);
    }

    equals(other: UserName): boolean { 
        return this._value === other._value;
    }


}