import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import { ApplicationContext } from "java:io.micronaut.context";
import { Environment } from "java:io.micronaut.context.env";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { ByteArrayOutputStream, PrintStream } from "java:java.io";
import { System } from "java:java.lang";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { GitStarCommand } from "./GitStarCommand";

@MicronautTest
export class GitStarCommandTest {

    @Test
    testGitStarCommand(): void {
        const context = ApplicationContext.run(Environment.CLI, Environment.TEST);
        const output = new ByteArrayOutputStream();
        const out = System.out;
        System.setOut(new PrintStream(output));
        try {
            PicocliRunner.run(GitStarCommand, context, "-v");
        } finally {
            System.setOut(out);
            context.close();
        }

        Assertions.assertTrue(output.toString().includes("micronaut-projects/micronaut-core has 6001 stars"));
        Assertions.assertTrue(output.toString().includes("remkop/picocli has 5002 stars"));
        Assertions.assertTrue(output.toString().includes("License: Apache License 2.0"));
    }
}
