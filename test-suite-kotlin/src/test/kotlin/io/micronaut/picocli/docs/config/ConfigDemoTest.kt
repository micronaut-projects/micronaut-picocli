package io.micronaut.picocli.docs.config

import io.micronaut.configuration.picocli.PicocliRunner
import io.micronaut.context.ApplicationContext
import io.micronaut.context.env.Environment
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test

class ConfigDemoTest {

    @Test
    fun testConfigurationExample() {
        ApplicationContext.run(Environment.CLI, Environment.TEST).use { ctx ->
            val args = arrayOf<String>()
            val called = PicocliRunner.call(ConfigDemo::class.java, ctx, *args)

            assertEquals("Hi!", called)
        }
    }

    @Test
    fun testExecuteConfiguresTheCommandLine() {
        assertEquals(0, execute())
        assertEquals(2, execute("--unknown"))
    }

    private fun execute(vararg args: String): Any? {
        // private in the sample, whose main method ends the process
        val execute = ConfigDemo.Companion::class.java
            .getDeclaredMethod("execute", Class::class.java, Array<String>::class.java)
        execute.isAccessible = true
        return execute.invoke(ConfigDemo.Companion, ConfigDemo::class.java, args)
    }
}
