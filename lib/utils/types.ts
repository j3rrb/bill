import { CheckingTransactionEnum, EntryTransactionEnum, OutTransactionEnum } from "./enums"

export type Optional<T, K extends keyof T> =
    Omit<T, K> & Partial<Pick<T, K>>

export type TransactionTypeEnum = EntryTransactionEnum | OutTransactionEnum
 | CheckingTransactionEnum

