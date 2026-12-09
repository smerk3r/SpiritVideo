#include "media_extensions.h"
#include <ctype.h>
#include <string.h>

static int equals_ignore_case(const char *a, const char *b) {
    while (*a && *b) {
        if (tolower((unsigned char)*a) != tolower((unsigned char)*b)) return 0;
        ++a; ++b;
    }
    return *a == '\0' && *b == '\0';
}

sv_media_kind sv_classify_extension(const char *file_name) {
    if (!file_name) return SV_MEDIA_UNKNOWN;
    const char *dot = strrchr(file_name, '.');
    if (!dot || !dot[1]) return SV_MEDIA_UNKNOWN;
    const char *ext = dot + 1;
    if (equals_ignore_case(ext, "mp4") || equals_ignore_case(ext, "mov") ||
        equals_ignore_case(ext, "mkv") || equals_ignore_case(ext, "webm")) return SV_MEDIA_VIDEO;
    if (equals_ignore_case(ext, "mp3") || equals_ignore_case(ext, "wav") ||
        equals_ignore_case(ext, "m4a") || equals_ignore_case(ext, "aac")) return SV_MEDIA_AUDIO;
    if (equals_ignore_case(ext, "png") || equals_ignore_case(ext, "jpg") ||
        equals_ignore_case(ext, "jpeg") || equals_ignore_case(ext, "webp")) return SV_MEDIA_IMAGE;
    return SV_MEDIA_UNKNOWN;
}