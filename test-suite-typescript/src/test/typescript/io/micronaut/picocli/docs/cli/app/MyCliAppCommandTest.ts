import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import type { ApplicationContext } from "java:io.micronaut.context";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { ByteArrayOutputStream, PrintStream } from "java:java.io";
import { System } from "java:java.lang";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { MyCliAppCommand } from "./MyCliAppCommand";

@MicronautTest({ environments: ["cli"] })
export class MyCliAppCommandTest {

    @Inject
    private context!: ApplicationContext;

    @Test
    testWithCommandLineOption(): void {
        const output = new ByteArrayOutputStream();
        const out = System.out;
        System.setOut(new PrintStream(output));
        try {
            PicocliRunner.run(MyCliAppCommand, this.context, "-v");
        } finally {
            System.setOut(out);
        }

        Assertions.assertTrue(output.toString().includes("Hi!"));
    }
}
