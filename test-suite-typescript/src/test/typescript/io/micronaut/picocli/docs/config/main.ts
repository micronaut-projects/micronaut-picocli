import { MicronautFactory } from "java:io.micronaut.configuration.picocli";
import { ApplicationContext } from "java:io.micronaut.context";
import { Environment } from "java:io.micronaut.context.env";
import { CommandLine } from "java:picocli";
import { ConfigDemo } from "./ConfigDemo";

export default function main(args: string[]): number {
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
