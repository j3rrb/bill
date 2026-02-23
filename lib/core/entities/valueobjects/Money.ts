import ValueObject from "@/core/abstract/ValueObject";

type MoneyProps = {
    amount: number;
    currency: string;
};

export class Money extends ValueObject<MoneyProps> {
    private constructor(props: MoneyProps) {
        super(props);
    }

    static create(amount: number, currency: string): Money {
        if (!Number.isFinite(amount)) {
            throw new Error("Invalid amount");
        }

        if (!currency || currency.length !== 3) {
            throw new Error("Invalid currency");
        }

        return new Money({
            amount,
            currency: currency.toUpperCase(),
        });
    }

    get amount(): number {
        return this.props.amount;
    }

    get currency(): string {
        return this.props.currency;
    }

    add(other: Money): Money {
        this.ensureSameCurrency(other);
        return Money.create(this.amount + other.amount, this.currency);
    }

    subtract(other: Money): Money {
        this.ensureSameCurrency(other);
        return Money.create(this.amount - other.amount, this.currency);
    }

    private ensureSameCurrency(other: Money) {
        if (this.currency !== other.currency) {
            throw new Error("Currency mismatch");
        }
    }
}