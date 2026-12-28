import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import type { ApplicationContext } from "java:io.micronaut.context";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { ConfigDemo } from "./ConfigDemo";
import main from "./main";

@MicronautTest({ environments: ["cli"] })
export class ConfigDemoTest {

    @Inject
    private context!: ApplicationContext;

    @Test
    testConfigurationExample(): void {
        const called = PicocliRunner.call(ConfigDemo, this.context);

        Assertions.assertEquals("Hi!", called);
    }

    @Test
    testMainRunsTheCommand(): void {
        Assertions.assertEquals(0, main([]));
        Assertions.assertEquals(2, main(["--unknown"]));
    }
}
