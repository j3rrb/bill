export default function EventLogger(target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log(`Chamando ${propertyKey}`);
        return originalMethod.apply(this, args);
    };
}