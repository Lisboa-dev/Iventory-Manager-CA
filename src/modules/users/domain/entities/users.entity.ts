// domain/entities/user.entity.ts
import{
  Email,
  PhoneNumber, 
  UserStatus, 
  UserId, 
  Password, 
  Name,
  UserName

} from '@modules/users/domain/value-objects/allClasses.vo'
import { EventCreateUser, EventDeleteUser } from '../events/allEvents'



export class User {

  private domainEvents: object[] = []

  private constructor(
    private readonly _id: UserId,
    private _userName:UserName,
    private _email: Email,
    private _name: Name,
    private _phoneNumber: PhoneNumber,
    private _password: Password,
    private _status: UserStatus,
    private readonly _createdAt: Date,
    private _updatedAt?: Date,
  ) {}

  get id() { return this._id }
  get email() { return this._email }
  get name() { return this._name }
  get phoneNumber() { return this._phoneNumber }
  get status() { return this._status }
  get createdAt() { return this._createdAt }
  get updatedAt() { return this._updatedAt }
  get password() { return this._password }
  get userName() {return this._userName}
  

  static create(props: {
    email: string
    name: string
    phoneNumber: string
    password: string
    userName: string
 
  }){

    const email = Email.create(props.email)
    const phoneNumber = PhoneNumber.create(props.phoneNumber)
    const password = Password.create(props.password)
    const name = Name.create(props.name); // criar tipe vo name
    const userStatus = UserStatus.ACTIVE;
    const userName = UserName.create(props.userName)

    let user 
   try{
     user = new User(
      UserId.create(),
      userName,
      email,
      name,
      phoneNumber,
      password,
      userStatus,
      new Date(),
      undefined,
      
    )
  }catch(e){throw e}
    const event = new EventCreateUser(user.email.value, user.name.value, user.id.value)
    user.addEvent(event)
    return user
  }



  static restore(props: {
    id: string
    userName:string
    email: string
    name: string
    phoneNumber: string
    password: string
    status: string
    createdAt: Date
    updatedAt?: Date
  }){ 
     
    return new User(
      UserId.restore(props.id),
      UserName.restore(props.userName),
      Email.restore(props.email),
      Name.restore(props.name),
      PhoneNumber.restore(props.phoneNumber),
      Password.restore(props.password),
      UserStatus.restore(props.status),
      props.createdAt,
      props.updatedAt, 
     
    )
  }

  private touch() {
    return this._updatedAt = new Date()
  }


 changeAllInfo(newEmail: Email,){

    }

 changePhoneNumber( newPhoneNumber: PhoneNumber): PhoneNumber {
   
    this.touch()
    return this._phoneNumber = newPhoneNumber
  }

 changeName( newName: string): Name {
    newName.toString().trim();
    this._name = Name.create(newName)
    this.touch() 
    return this._name
  }

  changePassword(newPassword: Password) {
    
   this._password = newPassword
   this.touch()
 }

  changeEmail(newEmail: Email) {
    
    this._email = newEmail
    this.touch()
  }


 deactivate() {
  if (this._status === UserStatus.INACTIVE) return
  this._status = UserStatus.INACTIVE
  this.touch()
 }

  activate() {
    if (this._status === UserStatus.ACTIVE) return
    this._status = UserStatus.ACTIVE
    this.touch()
  }

  delete():User{
    const event = new EventDeleteUser(this._email.value, this._name.value, this._id.value)
    this.addEvent(event)
    return this
  }

  adminDelete(){}

  pullEvents(): any[] {
    const events = [...this.domainEvents]
    this.domainEvents = []
    return events
  }


  addEvent(event: any) {
    this.domainEvents.push(event)
  }
}

