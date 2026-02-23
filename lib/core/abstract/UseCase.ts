export default abstract class AbstractUseCase {
    abstract execute(...args: any[]): void | Promise<void>;
}