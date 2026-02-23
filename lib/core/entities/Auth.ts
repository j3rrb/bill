import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface AuthProps extends AbstractEntityOptionalProps {
    hash: string
    salt: number | string
}

export default class Auth extends AbstractEntity {
    constructor(props: AuthProps) {
        super(props)
        Object.assign(this, props)
    }
}