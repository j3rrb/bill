import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface BankLimitProps extends AbstractEntityOptionalProps {
    overdraftLimit: number;
    pixLimit: number;
    transferLimit: number;
}

export default class BankLimit extends AbstractEntity {
    constructor(props: BankLimitProps) {
        super(props)
    }
}