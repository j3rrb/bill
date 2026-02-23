export interface RepositoryFilters<T> {
    limit: number;
    offset: number;
}

export abstract class AbstractRepository<T> {
    data: T[] = []

    constructor(data: T[] = []) {
        Object.assign(this, { data })
    }

    abstract create(data: T): T | Promise<T>;
    abstract get(id: string): (null | T) | Promise<null | T>;
    abstract list(filters: RepositoryFilters<T>): T[] | Promise<T[]>;
    abstract update(id: string, partial: Partial<T>): T | Promise<T>;
    abstract delete(id: string): T | Promise<T>;
}
