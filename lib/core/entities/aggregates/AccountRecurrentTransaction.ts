import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import AccountTransaction from "./AccountTransaction";

interface AccountRecurrentTransactionProps extends AbstractEntityOptionalProps {
    transaction: AccountTransaction
    start: Date
    end: Date
    lastExecutionDate: Date | null
}

export default class AccountRecurrentTransaction extends AbstractEntity {
    constructor(props: AccountRecurrentTransactionProps) {
        super(props)
        Object.assign(this, props)
    }
}