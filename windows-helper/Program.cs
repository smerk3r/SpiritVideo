Console.WriteLine("SpiritVideo Windows Helper");
Console.WriteLine($"Operating system: {Environment.OSVersion}");
Console.WriteLine($"FFmpeg: {FindOnPath("ffmpeg") ?? "not found"}");
static string? FindOnPath(string executable) {
 var path=Environment.GetEnvironmentVariable("PATH") ?? "";
 foreach(var folder in path.Split(Path.PathSeparator)) {
  var candidate=Path.Combine(folder,executable+(OperatingSystem.IsWindows()?".exe":""));
  if(File.Exists(candidate)) return candidate;
 }
 return null;
}