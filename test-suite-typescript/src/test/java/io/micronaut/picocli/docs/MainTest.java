package io.micronaut.picocli.docs;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Starts a command as an application does, in a process of its own with the main class of the TypeScript run time.
 */
class MainTest {

    @Test
    void mainRunsTheCommandWithItsOptions(@TempDir Path directory) throws Exception {
        Path log = directory.resolve("command.log");
        List<String> command = new ArrayList<>(List.of(
            Path.of(System.getProperty("java.home"), "bin", "java").toString(), "-cp", System.getProperty("java.class.path"),
            "io.micronaut.context.typescript.TypeScriptApplication", "-v"));
        Process process = new ProcessBuilder(command).redirectErrorStream(true).redirectOutput(log.toFile()).start();
        try {
            assertTrue(process.waitFor(60, TimeUnit.SECONDS), "the process has not ended");
            String output = Files.readString(log);
            assertEquals(0, process.exitValue(), output);
            assertTrue(output.contains("Hi!"), output);
        } finally {
            process.destroyForcibly();
        }
    }
}
