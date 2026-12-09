//! Dependency-free validation helpers shared by SpiritVideo media workflows.

#[derive(Debug, PartialEq, Eq)]
pub enum MediaKind { Video, Audio, Image }

pub fn classify_extension(file_name: &str) -> Option<MediaKind> {
    let ext = file_name.rsplit('.').next()?.to_ascii_lowercase();
    match ext.as_str() {
        "mp4" | "mov" | "mkv" | "webm" | "avi" => Some(MediaKind::Video),
        "mp3" | "wav" | "m4a" | "aac" | "ogg" | "flac" => Some(MediaKind::Audio),
        "png" | "jpg" | "jpeg" | "webp" | "gif" => Some(MediaKind::Image),
        _ => None,
    }
}

pub fn is_safe_project_name(name: &str) -> bool {
    !name.trim().is_empty()
        && name.len() <= 64
        && name.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == ' ')
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn classifies_common_media() {
        assert_eq!(classify_extension("clip.MP4"), Some(MediaKind::Video));
        assert_eq!(classify_extension("track.mp3"), Some(MediaKind::Audio));
        assert_eq!(classify_extension("cover.webp"), Some(MediaKind::Image));
    }

    #[test]
    fn rejects_unknown_extensions_and_unsafe_names() {
        assert_eq!(classify_extension("payload.exe"), None);
        assert!(!is_safe_project_name("../escape"));
        assert!(is_safe_project_name("My Edit 01"));
    }
}