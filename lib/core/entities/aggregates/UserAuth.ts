import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import User from "../User";
import Auth from "../Auth";

interface UserAuthProps extends AbstractEntityOptionalProps {
    user: User
    auth: Auth
}

export default class UserAuth extends AbstractEntity {
    constructor(props: UserAuthProps) {
        super(props)
        Object.assign(this, props)
    }
}