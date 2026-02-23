import ValueObject from "@/core/abstract/ValueObject";

type EmailProps = {
    value: string;
};

export class Email extends ValueObject<EmailProps> {
    private constructor(props: EmailProps) {
        super(props);
    }

    static create(value: string): Email {
        const normalized = value.trim().toLowerCase();

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalized)) {
            throw new Error("Invalid email format");
        }

        return new Email({ value: normalized });
    }

    get value(): string {
        return this.props.value;
    }
}