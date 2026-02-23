import AbstractEntity, { AbstractEntityOptionalProps } from "../abstract/Entity";

interface TransactionConfigProps extends AbstractEntityOptionalProps {
    installments_count: number;
    passive: boolean
    discount: number;
    dailyFeePercent: number;
}

export default class TransactionConfig extends AbstractEntity {
    constructor(props: TransactionConfigProps) {
        super(props)
        Object.assign(this, props)
    }
}