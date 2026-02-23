import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import Account from "../Account";
import BankLimit from "../BankLimit";

interface AccountLimitProps extends AbstractEntityOptionalProps {
    account: Account;
    limit: BankLimit
}

export default class AccountLimit extends AbstractEntity {
    constructor(props: AccountLimitProps) {
        super(props)
    }
}