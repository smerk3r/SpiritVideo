#include <cstdlib>
#include <iostream>
int main() {
    const int result = std::system("ffmpeg -version");
    if (result == 0) { std::cout << "FFmpeg is available.\\n"; return 0; }
    std::cout << "FFmpeg was not found or could not be started.\\n";
    return 1;
}