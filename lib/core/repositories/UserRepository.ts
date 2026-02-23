import { AbstractRepository, RepositoryFilters } from "../abstract/Repository";
import User from "../entities/User";

export default class UserRepository extends AbstractRepository<User> {
    constructor() {
        super()
    }

    create(user: User) {
        this.data.push(user)

        return user
    }

    get(id: string) {
        return this.data.find((u) => u.id === id) ?? null
    }

    list(filters: RepositoryFilters<User>) {
        return this.data
    }

    update(id: string, partial: User) {
        const user = this.get(id)

        if (!user) throw new Error('User not found!')

        this.data = this.data.map((u) => u.id === id ? Object.assign(user, partial) : u)

        return user
    }

    delete(id: string) {
        const user = this.get(id)

        if (!user) throw new Error('User not found')

        this.data = this.data.filter((u) => u.id !== id)

        return user
    }
}