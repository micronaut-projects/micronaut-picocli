package io.micronaut.picocli.docs.config;

import io.micronaut.configuration.picocli.PicocliRunner;
import io.micronaut.context.ApplicationContext;
import io.micronaut.context.env.Environment;
import org.junit.jupiter.api.Test;

import java.lang.reflect.Method;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ConfigDemoTest {

    @Test
    void testConfigurationExample() {

        try (ApplicationContext ctx = ApplicationContext.run(Environment.CLI, Environment.TEST)) {
            String[] args = new String[] { };
            Object called = PicocliRunner.call(ConfigDemo.class, ctx, args);

            assertEquals("Hi!", called);
        }
    }

    @Test
    void testExecuteConfiguresTheCommandLine() throws Exception {
        assertEquals(0, execute());
        assertEquals(2, execute("--unknown"));
    }

    private static Object execute(String... args) throws Exception {
        // private in the sample, whose main method ends the process
        Method execute = ConfigDemo.class.getDeclaredMethod("execute", Class.class, String[].class);
        execute.setAccessible(true);
        return execute.invoke(null, ConfigDemo.class, args);
    }
}
