export class EventCreateUser {
  private _values:{fila:string, event:string,  data:{email:string, name:string, id:string}}
  private readonly _fila='User'
  private readonly _event='user-created'
  constructor(
    private  email: string,
    private  name: string,
    private id:string
  ) {
    this._values = {fila:this._fila, event:this._event, data:{email:this.email, name:this.name, id:this.id}}
  }

   get values(){return this._values}
   get fila(){return this._fila}
   get event(){return this._event}
   get data(){return this._values.data}
}
