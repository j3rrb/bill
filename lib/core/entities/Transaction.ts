import { TransactionTypeEnum } from "@/utils/types";
import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface TransactionProps extends AbstractEntityOptionalProps {
    type: TransactionTypeEnum;
    value: number
    date: Date | null
    description: string | null
    externalRef: string | null
}

export default class Transaction extends AbstractEntity {
    constructor(props: TransactionProps) {
        super(props)
        Object.assign(this, props)
    }
}