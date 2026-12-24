// tag::imports[]
import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import { Prototype } from "java:io.micronaut.context.annotation";
import { OneObject } from "java:io.micronaut.context.typescript";
import { AllowsReflection } from "java:io.micronaut.core.annotation";
import type { Runnable } from "java:java.lang";
import { CommandLine } from "java:picocli";
// end::imports[]

// tag::class[]
@CommandLine.Command({ name: "my-cli-app", description: "...", mixinStandardHelpOptions: true }) // <1>
@AllowsReflection
@Prototype
@OneObject
export class MyCliAppCommand implements Runnable { // <2>

    private verboseOutput = false;

    @CommandLine.Option({ names: ["-v", "--verbose"], description: "..." }) // <3>
    set verbose(verbose: boolean) {
        this.verboseOutput = verbose;
    }

    static main(args: string[]): void {
        PicocliRunner.run(MyCliAppCommand, ...args); // <4>
    }

    run(): void { // <5>
        // business logic here
        if (this.verboseOutput) {
            console.info("Hi!");
        }
    }
}
// end::class[]
