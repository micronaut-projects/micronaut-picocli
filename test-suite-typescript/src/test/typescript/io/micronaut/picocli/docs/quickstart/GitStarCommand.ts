// tag::imports[]
import { PicocliRunner } from "java:io.micronaut.configuration.picocli";
import { OneObject } from "java:io.micronaut.context.typescript";
import { AllowsReflection } from "java:io.micronaut.core.annotation";
import { HttpRequest } from "java:io.micronaut.http";
import { HttpClient } from "java:io.micronaut.http.client";
import { Client } from "java:io.micronaut.http.client.annotation";
import { Inject } from "java:jakarta.inject";
import { type Runnable, System } from "java:java.lang";
import { Map } from "java:java.util";
import { CommandLine } from "java:picocli";
// end::imports[]

// tag::class[]
@CommandLine.Command({ name: "git-star", header: [
    "@|green       _ _      _             |@", // <1>
    "@|green  __ _(_) |_ __| |_ __ _ _ _  |@",
    "@|green / _` | |  _(_-<  _/ _` | '_| |@",
    "@|green \\__, |_|\\__/__/\\__\\__,_|_|@",
    "@|green |___/                        |@"],
    description: "Shows GitHub stars for a project",
    mixinStandardHelpOptions: true,
    version: "git-star 0.1" }) // <2>
@AllowsReflection
@OneObject
export class GitStarCommand implements Runnable {

    @Client("https://api.github.com")
    @Inject
    client!: HttpClient; // <3>

    private showDetails = false;

    private slugs: string[] = [];

    @CommandLine.Option({ names: ["-v", "--verbose"], description: "Shows some project details" })
    set verbose(verbose: boolean) {
        this.showDetails = verbose;
    }

    @CommandLine.Parameters({ // <4>
        description: "One or more GitHub slugs (comma separated) to show stargazers for. Default: ${DEFAULT-VALUE}",
        split: ",",
        defaultValue: "micronaut-projects/micronaut-core,remkop/picocli",
        paramLabel: "<owner/repo>"
    })
    set githubSlugs(githubSlugs: string[]) {
        this.slugs = githubSlugs;
    }

    async run(): Promise<void> { // <5>
        for (const slug of this.slugs) {
            const httpRequest = HttpRequest.GET(`/repos/${slug}`)
                .header("User-Agent", "remkop-picocli");
            const project = (await this.client.retrieve(httpRequest, Map))!;
            System.out.println(`${slug} has ${project.get("watchers")} stars`);

            if (this.showDetails) {
                System.out.println(`Description: ${project.get("description")}
License: ${project.get("license")?.get("name")}
Forks: ${project.get("forks")}
Open issues: ${project.get("open_issues")}
`);
            }
        }
    }

    static main(args: string[]): void {
        const exitCode = PicocliRunner.execute(GitStarCommand, ...args);
        System.exit(exitCode);
    }
}
// end::class[]
