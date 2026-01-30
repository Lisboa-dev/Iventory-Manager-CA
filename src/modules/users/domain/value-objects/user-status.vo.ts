import { enumStatus } from "../enums/users-status.enums";
 
export class UserStatus{

    private constructor(private readonly _value: enumStatus) {}
      get value() {return this._value; }

    static ACTIVE = new UserStatus(enumStatus.ACTIVE)
    static INACTIVE = new UserStatus(enumStatus.INACTIVE)
    static SUSPENDED = new UserStatus(enumStatus.SUSPENDED)
    static BANNED = new UserStatus(enumStatus.BANNED)

    static create(status: enumStatus): UserStatus {  
     return new UserStatus(status);
    }

    static restore(status: string): UserStatus {
       
       
            if (!Object.values(enumStatus).includes(status as enumStatus)) {
                throw new Error(`Invalid UserStatus: ${status}`);
            }
          
        return  new UserStatus(status as enumStatus);
    }
   static fromString(status: string): UserStatus {
        if (!Object.values(enumStatus).includes(status as enumStatus)) {
            throw new Error(`Invalid UserStatus: ${status}`);
        }

        return new UserStatus(status as enumStatus);
    }
 
    equals(other: UserStatus): boolean {    
        return this._value === other._value;
    }
    static getAllStatuses(): UserStatus[] {
        return [
            UserStatus.ACTIVE,
            UserStatus.INACTIVE,
            UserStatus.SUSPENDED,
            UserStatus.BANNED
        ];
    }

}