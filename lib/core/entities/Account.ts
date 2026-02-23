import { AccountStatusEnum, AccountTypeEnum } from "@/utils/enums";
import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface AccountProps extends AbstractEntityOptionalProps {
    number: string
    agency: string | null;
    institution: string;
    type: AccountTypeEnum
    currency: string
    status: AccountStatusEnum
}

export default class Account extends AbstractEntity {
    constructor(props: AccountProps) {
        super(props)
        Object.assign(this, props)
    }
}