package io.micronaut.picocli.docs;

import io.micronaut.configuration.picocli.PicocliRunner;
import io.micronaut.context.ApplicationContext;
import io.micronaut.context.env.Environment;
import org.junit.jupiter.api.Test;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.Map;
import java.util.concurrent.Callable;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Runs the TypeScript commands as {@code main} does, from a thread that is no event loop, where there is more than one.
 */
class CommandFromMainThreadTest {

    @Test
    void theOptionsReachTheRunMethod() throws Exception {
        String output = run("io.micronaut.picocli.docs.cli.app.MyCliAppCommand", 4, "-v");

        assertEquals(4, output.split("Hi!", -1).length - 1, output);
    }

    @Test
    void theParametersReachTheRunMethod() throws Exception {
        String output = run("io.micronaut.picocli.docs.quickstart.GitStarCommand", 1, "-v", "remkop/picocli");

        assertTrue(output.contains("remkop/picocli has 5002 stars"), output);
        assertTrue(output.contains("License: "), output);
        assertFalse(output.contains("micronaut-projects/micronaut-core has "), output);
    }

    @Test
    void theOtherCommandsRun() throws Exception {
        try (ApplicationContext context = context()) {
            assertEquals("Hi!", call(context, "io.micronaut.picocli.docs.config.ConfigDemo"));
            assertEquals("Hi Top Command!", call(context, "io.micronaut.picocli.docs.subcommand.TopCommand"));
            assertEquals("Hi Sub Command 1!", call(context, "io.micronaut.picocli.docs.subcommand.SubCmd1"));
            assertEquals("Hi Sub Command 2!", call(context, "io.micronaut.picocli.docs.subcommand.SubCmd2"));
        }
    }

    private static ApplicationContext context() {
        return ApplicationContext.run(
            Map.of("micronaut.netty.event-loops.default.num-threads", 4), Environment.CLI, Environment.TEST);
    }

    private static Object call(ApplicationContext context, String command) throws Exception {
        return PicocliRunner.call(Class.forName(command).asSubclass(Callable.class), context);
    }

    private static String run(String command, int times, String... args) throws Exception {
        Class<? extends Runnable> type = Class.forName(command).asSubclass(Runnable.class);
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        PrintStream out = System.out;
        System.setOut(new PrintStream(output));
        try (ApplicationContext context = context()) {
            for (int i = 0; i < times; i++) {
                PicocliRunner.run(type, context, args);
            }
        } finally {
            System.setOut(out);
        }
        return output.toString();
    }
}
