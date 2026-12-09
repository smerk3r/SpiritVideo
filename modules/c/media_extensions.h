#ifndef SPIRITVIDEO_MEDIA_EXTENSIONS_H
#define SPIRITVIDEO_MEDIA_EXTENSIONS_H

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    SV_MEDIA_UNKNOWN = 0,
    SV_MEDIA_VIDEO = 1,
    SV_MEDIA_AUDIO = 2,
    SV_MEDIA_IMAGE = 3
} sv_media_kind;

sv_media_kind sv_classify_extension(const char *file_name);

#ifdef __cplusplus
}
#endif
#endif