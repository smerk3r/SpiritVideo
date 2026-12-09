package dev.projectfix.spiritvideo;

import java.util.List;

/** A reusable edit preset shown in the SpiritVideo template browser. */
public record Template(
    String id,
    String name,
    String category,
    String aspectRatio,
    int targetSeconds,
    List<String> tags
) {
    public Template {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("Template id is required");
        if (name == null || name.isBlank()) throw new IllegalArgumentException("Template name is required");
        if (targetSeconds < 1 || targetSeconds > 600) throw new IllegalArgumentException("Duration must be 1..600 seconds");
        tags = List.copyOf(tags == null ? List.of() : tags);
    }
}