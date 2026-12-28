package micronaut.picocli.docs.cli.app;

import io.micronaut.configuration.picocli.PicocliRunner;

/**
 * The main class of the Python command: Java cannot start the {@code main} method of a Python class.
 * The guide shows it.
 */
public class Application {

    public static void main(String[] args) throws ClassNotFoundException {
        System.exit(PicocliRunner.execute(Class.forName("micronaut.picocli.docs.cli.app.MyCliAppCommand"), args));
    }
}
