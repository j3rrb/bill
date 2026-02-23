import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import User from "../User";
import Card from "../Card";

interface UserCardProps extends AbstractEntityOptionalProps {
    user: User
    card: Card
}

export default class UserCard extends AbstractEntity {
    constructor(props: UserCardProps) {
        super(props)
        Object.assign(this, props)
    }
}