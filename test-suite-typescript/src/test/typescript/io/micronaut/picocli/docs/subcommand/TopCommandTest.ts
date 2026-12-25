import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import type { ApplicationContext } from "java:io.micronaut.context";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import main from "./main";
import { SubCmd1, SubCmd2, TopCommand } from "./TopCommand";

@MicronautTest({ environments: ["cli"] })
export class TopCommandTest {

    @Inject
    private context!: ApplicationContext;

    @Test
    testSubCommandsExample(): void {
        Assertions.assertEquals("Hi Top Command!", PicocliRunner.call(TopCommand, this.context));
        Assertions.assertEquals("Hi Sub Command 1!", PicocliRunner.call(SubCmd1, this.context));
        Assertions.assertEquals("Hi Sub Command 2!", PicocliRunner.call(SubCmd2, this.context));
    }

    @Test
    testSubCommandIsFoundByName(): void {
        Assertions.assertEquals(0, PicocliRunner.execute(TopCommand, this.context, "subcmd1"));
        Assertions.assertEquals(0, PicocliRunner.execute(TopCommand, this.context, "subcmd2"));
        Assertions.assertEquals(2, PicocliRunner.execute(TopCommand, this.context, "subcmd3"));
    }

    @Test
    testMainRunsTheCommand(): void {
        Assertions.assertEquals(0, main(["subcmd2"]));
        Assertions.assertEquals(2, main(["subcmd3"]));
    }
}
