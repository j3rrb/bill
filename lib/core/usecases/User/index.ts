import User from "@/core/entities/User";
import UserRepository from "@/core/repositories/UserRepository";

export function CreateUserUseCase(repository: UserRepository, user: User) {
    return repository.create(user)
}

export function GetUserUseCase(repository: UserRepository, id: string) {
    return repository.get(id)
}
