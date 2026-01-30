export class Name{

 private constructor(private readonly _value: string) {}

    get value() { return this._value }

    static create(name: string): Name {  

        name = name.trim();
        
        if(this.isValid(name) === false){
            throw new Error('Invalid name format');
        }

        return new Name(name);
    }
   
    static restore(name: string): Name {

        name = name.trim();

        if(this.isValid(name) === false){
            throw new Error('Invalid name format');
        }

        return new Name(name);
    }

    static isValid(name: string): boolean {
        const nameRegex = /\w{3,20}/;
        return nameRegex.test(name);
    }

    static fromString(name: string): Name {
        if (!this.isValid(name)) {
            throw new Error('Invalid name format');
        }
        return new Name(name);
    }

    equals(other: Name): boolean { 
        return this._value === other._value;
    }


}