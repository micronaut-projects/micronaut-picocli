// tag::imports[]
import { Prototype } from "java:io.micronaut.context.annotation";
import { AllowsReflection } from "java:io.micronaut.core.annotation";
import type { Callable } from "java:java.util.concurrent";
import { CommandLine } from "java:picocli";
// end::imports[]

// tag::class[]
@CommandLine.Command({ name: "configuration-example" })
@AllowsReflection
@Prototype
export class ConfigDemo implements Callable<string> {

    call(): string {
        return "Hi!";
    }
}
// end::class[]
