import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface UserProps extends AbstractEntityOptionalProps {
    username: string;
    email: string
    firstName: string
    lastName: string
    birthDate: Date | null    
}

export default class User extends AbstractEntity {
    constructor(props: UserProps) {
        super(props)
        Object.assign(this, props)
    }
}