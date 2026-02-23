import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface CardProps extends AbstractEntityOptionalProps {
    expirationDate: Date
    holderName: string;
    holderSecurityId: string;
    securityCode: string;
}

export default class Card extends AbstractEntity {
    constructor(props: CardProps) {
        super(props)
    }
}