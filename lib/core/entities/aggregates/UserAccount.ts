import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import User from "../User";
import Account from "../Account";

interface UserAccountProps extends AbstractEntityOptionalProps {
    user: User
    account: Account
}

export default class UserAccount extends AbstractEntity {
    constructor(props: UserAccountProps) {
        super(props)
        Object.assign(this, props)
    }
}