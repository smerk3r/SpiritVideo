package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os/exec"
	"time"
)

type Health struct {
	App            string `json:"app"`
	Status         string `json:"status"`
	FFmpegFound    bool   `json:"ffmpeg_found"`
	ServerTimeUTC  string `json:"server_time_utc"`
}

func health(w http.ResponseWriter, _ *http.Request) {
	_, err := exec.LookPath("ffmpeg")
	w.Header().Set("Content-Type", "application/json")
	if err != nil { w.WriteHeader(http.StatusServiceUnavailable) }
	_ = json.NewEncoder(w).Encode(Health{
		App: "SpiritVideo", Status: map[bool]string{true:"ready", false:"ffmpeg_missing"}[err == nil],
		FFmpegFound: err == nil, ServerTimeUTC: time.Now().UTC().Format(time.RFC3339),
	})
}

func main() {
	http.HandleFunc("/health", health)
	log.Println("SpiritVideo Go diagnostics listening on 127.0.0.1:8766")
	log.Fatal(http.ListenAndServe("127.0.0.1:8766", nil))
}