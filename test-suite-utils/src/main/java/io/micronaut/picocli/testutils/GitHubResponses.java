package io.micronaut.picocli.testutils;

import io.micronaut.context.annotation.Requires;
import io.micronaut.context.env.Environment;
import io.micronaut.http.HttpRequest;
import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.ClientFilter;
import io.micronaut.http.annotation.RequestFilter;

import java.util.Map;

/**
 * Answers the requests of the {@code GitStarCommand} samples, so that their tests do not call the GitHub API.
 */
@Requires(env = Environment.TEST)
@ClientFilter("/repos/**")
public class GitHubResponses {

    private static final Map<String, Integer> WATCHERS = Map.of(
        "/repos/micronaut-projects/micronaut-core", 6001,
        "/repos/remkop/picocli", 5002
    );

    @RequestFilter
    HttpResponse<Map<String, Object>> answer(HttpRequest<?> request) {
        Integer watchers = WATCHERS.get(request.getPath());
        if (watchers == null) {
            return HttpResponse.notFound();
        }
        return HttpResponse.ok(Map.of(
            "watchers", watchers,
            "description", "A test project",
            "license", Map.of("name", "Apache License 2.0"),
            "forks", 3,
            "open_issues", 4
        ));
    }
}
