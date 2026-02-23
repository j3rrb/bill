import AbstractEntity, { AbstractEntityOptionalProps } from "@/core/abstract/Entity";
import AccountRecurrentTransaction from "./AccountRecurrentTransaction";

interface RecurrentTransactionScheduleProps extends AbstractEntityOptionalProps {
    recurrentTransaction: AccountRecurrentTransaction
    executionDate: Date
}

export default class RecurrentTransactionSchedule extends AbstractEntity {
    constructor(props: RecurrentTransactionScheduleProps) {
        super(props)
        Object.assign(this, props)
    }
} 