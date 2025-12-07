
export class User {
    id?: string;
    name: string;
    lastName: string;
    email: string;
    cpf: string;
    phone: string;
    password: string;

    constructor(props: Omit<User, 'id'>, id?:string){
        Object.assign(this, props);
        if(id) this.id = id;
    }
    
}