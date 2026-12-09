import {useState} from "react";
type Mode = "edit" | "banner" | "text";

export default function App() {
  const [mode,setMode] = useState<Mode>("edit");
  const [clips,setClips] = useState<FileList|null>(null);
  const [music,setMusic] = useState<File|null>(null);
  const [quality,setQuality] = useState("1080p");
  const [status,setStatus] = useState("");

  async function render() {
    if (!clips?.length) { setStatus("Сначала выбери видео."); return; }
    const form = new FormData();
    Array.from(clips).forEach(f=>form.append("clips",f));
    if (music) form.append("music",music);
    form.append("quality",quality);
    setStatus("Рендеринг…");
    try {
      const response = await fetch("http://127.0.0.1:8765/render",{method:"POST",body:form});
      const result = await response.json();
      if (!response.ok) throw new Error(result.detail ?? "Ошибка рендеринга");
      setStatus("Видео готово: "+result.file);
    } catch (e) { setStatus(e instanceof Error ? e.message : "Не удалось создать видео."); }
  }

  return <main className="shell">
    <header><div className="logo">SV</div><div><h1>SpiritVideo</h1><small>CREATE · EDIT · SHARE</small></div></header>
    <nav>
      <button className={mode==="edit"?"selected":""} onClick={()=>setMode("edit")}>Эдит</button>
      <button className={mode==="banner"?"selected":""} onClick={()=>setMode("banner")}>Баннер</button>
      <button className={mode==="text"?"selected":""} onClick={()=>setMode("text")}>Текст</button>
    </nav>
    {mode==="edit" && <section className="glass"><h2>Создать эдит</h2><p>Добавь видео и музыку, выбери качество.</p>
      <label>Видео<input type="file" accept="video/*" multiple onChange={e=>setClips(e.target.files)}/></label>
      <label>Музыка<input type="file" accept="audio/*" onChange={e=>setMusic(e.target.files?.[0]??null)}/></label>
      <label>Качество<select value={quality} onChange={e=>setQuality(e.target.value)}><option>720p</option><option>1080p</option><option>1440p</option><option>2160p</option></select></label>
      <button className="primary" onClick={render}>Создать видео</button><p role="status">{status}</p>
      <small>Пока доступна базовая склейка клипов. Эффекты и шаблоны будут добавлены следующими модулями.</small>
    </section>}
    {mode==="banner" && <section className="glass"><h2>Баннер</h2><p>Раздел для Telegram, YouTube, Discord и игровых обложек.</p><div className="tiles"><span>Telegram</span><span>YouTube</span><span>Discord</span><span>Gaming</span></div></section>}
    {mode==="text" && <section className="glass"><h2>Текст → видео</h2><textarea aria-label="Текст ролика" placeholder="Напиши текст будущего ролика…"/><p>Генератор вертикального видео будет подключён отдельным модулем.</p></section>}
    <footer>ProjectFixDev · SpiritVideo</footer>
  </main>;
}