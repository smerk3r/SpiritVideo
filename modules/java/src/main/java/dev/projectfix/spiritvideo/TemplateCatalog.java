package dev.projectfix.spiritvideo;

import java.util.List;
import java.util.Locale;
import java.util.Optional;

public final class TemplateCatalog {
    private static final List<Template> TEMPLATES = List.of(
        new Template("reels-fast", "Reels Fast Cut", "Reels", "9:16", 60, List.of("vertical", "fast", "social")),
        new Template("gaming-montage", "Gaming Montage", "Gaming", "16:9", 120, List.of("gaming", "montage")),
        new Template("anime-velocity", "Anime Velocity", "Anime", "9:16", 90, List.of("anime", "velocity")),
        new Template("phonk-beat", "Phonk Beat", "Phonk", "9:16", 75, List.of("phonk", "beat"))
    );

    private TemplateCatalog() {}

    public static List<Template> all() { return TEMPLATES; }

    public static Optional<Template> find(String id) {
        return TEMPLATES.stream().filter(t -> t.id().equalsIgnoreCase(id)).findFirst();
    }

    public static List<Template> search(String query) {
        String q = query == null ? "" : query.toLowerCase(Locale.ROOT).trim();
        if (q.isEmpty()) return TEMPLATES;
        return TEMPLATES.stream().filter(t ->
            t.name().toLowerCase(Locale.ROOT).contains(q)
            || t.category().toLowerCase(Locale.ROOT).contains(q)
            || t.tags().stream().anyMatch(tag -> tag.contains(q))
        ).toList();
    }

    public static void main(String[] args) {
        search(args.length == 0 ? "" : args[0]).forEach(System.out::println);
    }
}