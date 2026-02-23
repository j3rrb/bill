import { checksum } from "@/utils/hash";
import { Optional } from "@/utils/types";
import { ulid } from 'ulid'

export interface AbstractEntityProps {
    id: string;
    checksum: string;
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
}

export interface AbstractEntityOptionalProps extends Optional<AbstractEntityProps, 'createdAt' | 'updatedAt' | 'deletedAt' | 'id' | 'checksum'> { }

export default abstract class AbstractEntity {
    id: string = ulid();
    checksum: string | null = checksum(this);
    createdAt: Date = new Date()
    updatedAt: Date = new Date()
    deletedAt: Date | null = null

    constructor(props: AbstractEntityOptionalProps) {
        Object.assign(this, props)
    }

    isEqual(other: AbstractEntity) {
        return this.checksum === other.checksum
    }
}