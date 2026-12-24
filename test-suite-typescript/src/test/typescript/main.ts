import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import { MyCliAppCommand } from "./io/micronaut/picocli/docs/cli/app/MyCliAppCommand";

export default function main(args: string[]): number {
    return PicocliRunner.execute(MyCliAppCommand, ...args); // <4>
}
