import Foundation

/// Lightweight metadata model used by the future native Apple companion.
struct MediaAssetInfo: Codable, Identifiable {
    let id: UUID
    let fileName: String
    let fileExtension: String
    let byteCount: Int64
    let importedAt: Date

    init(url: URL, byteCount: Int64, importedAt: Date = .now) {
        self.id = UUID()
        self.fileName = url.deletingPathExtension().lastPathComponent
        self.fileExtension = url.pathExtension.lowercased()
        self.byteCount = byteCount
        self.importedAt = importedAt
    }

    var readableSize: String {
        ByteCountFormatter.string(fromByteCount: byteCount, countStyle: .file)
    }

    var isSupportedVideo: Bool {
        ["mp4", "mov", "m4v", "mkv"].contains(fileExtension)
    }

    var isSupportedAudio: Bool {
        ["mp3", "wav", "m4a", "aac"].contains(fileExtension)
    }
}