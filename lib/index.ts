import User from "./core/entities/User"
import UserRepository from "./core/repositories/UserRepository"
import { CreateUserUseCase } from "./core/usecases/User"

export default async function main() {
    const repository = new UserRepository()
    const user = new User({
        birthDate: new Date(),
        email: 'jao.emanuel@gmail.com',
        firstName: 'João',
        lastName: 'Emanuel',
        username: 'Naeriszen',
    })
    const persistedUser = CreateUserUseCase(repository, user)

    console.log('persistedUser', persistedUser);

    const retrievedUser = repository.get(user.id)

    console.log('retrievedUser', retrievedUser);
}

main().catch(console.error)
