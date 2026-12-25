from typing import Annotated

from jakarta.inject import Inject
from java.io import ByteArrayOutputStream, PrintStream
from java.lang import System
from micronaut.configuration.picocli import PicocliRunner
from micronaut.context import ApplicationContext
from micronaut.test.extensions.junit5.annotation import MicronautTest
from org.junit.jupiter.api import Test

from .MyCliAppCommand import MyCliAppCommand


@MicronautTest(environments=["cli"])
class MyCliAppCommandTest:

    ctx: Annotated[ApplicationContext, Inject]

    @Test
    def test_with_command_line_option(self):
        output = ByteArrayOutputStream()
        original = System.out
        System.setOut(PrintStream(output))
        try:
            PicocliRunner.run(MyCliAppCommand, self.ctx, ["-v"])
        finally:
            System.setOut(original)

        assert "Hi!" in output.toString()
