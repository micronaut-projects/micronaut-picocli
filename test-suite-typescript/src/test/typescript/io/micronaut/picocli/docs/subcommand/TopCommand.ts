// tag::imports[]
import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import { Prototype } from "java:io.micronaut.context.annotation";
import { AllowsReflection } from "java:io.micronaut.core.annotation";
import type { Callable } from "java:java.util.concurrent";
import { CommandLine } from "java:picocli";
// end::imports[]

// tag::class[]
@CommandLine.Command({ name: "subcmd1" })
@AllowsReflection
@Prototype
export class SubCmd1 implements Callable<string> { // <2>

    call(): string {
        return "Hi Sub Command 1!";
    }
}

@CommandLine.Command({ name: "subcmd2" })
@AllowsReflection
@Prototype
export class SubCmd2 implements Callable<string> { // <2>

    call(): string {
        return "Hi Sub Command 2!";
    }
}

@CommandLine.Command({ name: "topcmd", subcommands: [SubCmd1, SubCmd2] }) // <1>
@AllowsReflection
@Prototype
export class TopCommand implements Callable<string> { // <2>

    static main(args: string[]): void {
        PicocliRunner.execute(TopCommand, ...args); // <3>
    }

    call(): string {
        return "Hi Top Command!";
    }
}
// end::class[]
