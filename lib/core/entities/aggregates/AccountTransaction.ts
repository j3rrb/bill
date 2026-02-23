import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import Account from "../Account";
import Transaction from "../Transaction";
import Card from "../Card";
import TransactionConfig from "../TransactionConfig";

interface AccountTransactionProps extends AbstractEntityOptionalProps {
    from: Account
    to: Account
    transaction: Transaction
    transactionConfig: TransactionConfig
    card: Card | null
}

export default class AccountTransaction extends AbstractEntity {
    constructor(props: AccountTransactionProps) {
        super(props)
        Object.assign(this, props)
    }
}