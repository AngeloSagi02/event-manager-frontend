export interface Utente {
    id: string
    username : string
    password: string
    nome: string
    cognome: string
    email:string
    dataNascita: string
    città:string
    ruoli: string[]
    status: boolean
}
