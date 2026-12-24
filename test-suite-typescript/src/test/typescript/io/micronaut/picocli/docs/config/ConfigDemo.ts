// tag::imports[]
import { MicronautFactory } from "java:io.micronaut.configuration.picocli";
import { ApplicationContext } from "java:io.micronaut.context";
import { Prototype } from "java:io.micronaut.context.annotation";
import { Environment } from "java:io.micronaut.context.env";
import { AllowsReflection } from "java:io.micronaut.core.annotation";
import { System } from "java:java.lang";
import type { Callable } from "java:java.util.concurrent";
import { CommandLine } from "java:picocli";
import type { int } from "micronaut";
// end::imports[]

// tag::class[]
@CommandLine.Command({ name: "configuration-example" })
@AllowsReflection
@Prototype
export class ConfigDemo implements Callable<string> {

    private static execute(args: string[]): int {
        const context = ApplicationContext.builder(ConfigDemo, Environment.CLI).start(); // <1>
        try {
            return new CommandLine(ConfigDemo, new MicronautFactory(context)) // <2>
                .setCaseInsensitiveEnumValuesAllowed(true) // <3>
                .setUsageHelpAutoWidth(true) // <4>
                .execute(...args); // <5>
        } finally {
            context.close();
        }
    }

    static main(args: string[]): void {
        const exitCode = ConfigDemo.execute(args);
        System.exit(exitCode); // <6>
    }

    call(): string {
        return "Hi!";
    }
}
// end::class[]
