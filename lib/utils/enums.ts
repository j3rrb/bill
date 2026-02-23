export enum EntryTransactionEnum {
    SALARY = 'salary',
    PARTNER_COMPENSATION = 'partner_compensation',
    DIVIDEND = 'dividend',
    SELL = 'sell',
    YIELD = 'yield',
    REFUND = 'refund',
}

export enum OutTransactionEnum {
    FIXED = 'fixed',
    TEMPORARY = 'temporary',
    TAX = 'tax',
    BANK = 'bank',
}

export enum CheckingTransactionEnum {
    TRANSFER = 'transfer',
}

export enum AccountTypeEnum {
    PERSONAL = 'personal',
    COMBINED = 'combined',
    ENTERPRISE = 'enterprise',
}

export enum AccountStatusEnum {
    ACTIVE = 'active',
    BLOCKED = 'blocked',
    CLOSED = 'closed',
    PENDING = 'pending'
}

export enum AssetTypeEnum {
    REAL_STATE = 'real_state',
    STOCK = 'stock',
    CASH = 'cash',
    INTELLECTUAL = 'intellectual',
    CAR = 'car',
    OTHER = 'other'    
}

export enum ValuationMethodEnum {
    HISTORICAL = 'historical',
    MARK_TO_MARKET = 'mark_to_market',
    MANUAL = 'manual'
}

export enum RiskLevelEnum {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    HIGHEST = 'highest'
}

export enum AssetIncomeTypeEnum {
    NONE = 'none',
    FIXED = 'fixed',
    VARIABLE = 'variable'
}

export enum AssetStatusEnum {
    ACTIVE = 'active',
    DISPOSED = 'disposed',
    IMPAIRED = 'impaired'
}
