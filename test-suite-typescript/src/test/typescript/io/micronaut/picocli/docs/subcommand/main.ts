import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import { TopCommand } from "./TopCommand";

export default function main(args: string[]): number {
    return PicocliRunner.execute(TopCommand, ...args); // <3>
}
