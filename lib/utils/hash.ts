import stringify from "fast-json-stable-stringify"
import { createHash } from "node:crypto"

export function checksum(obj: Record<string, any>): string {
    const stable = stringify(obj)
    return createHash("sha512").update(stable).digest("hex")
}