"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Dime la marca y el modelo exacto de tu laptop, placa base, Mac o consola (PS5, Xbox, Steam Deck, ROG Ally, Switch) y te confirmo al instante qué SSD, HDD, carcasa o adaptador es 100% compatible.";

const INITIAL_SUGGESTIONS = [
  "¿Qué SSD M.2 con disipador sirve para PS5 Slim?",
  "¿Puedo poner un SSD PCIe 4.0 en una laptop PCIe 3.0?",
  "¿Qué SSD M.2 2230 conviene para Steam Deck OLED?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qdlp-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qdlp_visitor_id");
      if (!vid) {
        vid = `qdlp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qdlp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "No pude responder ahora mismo. Prueba en unos segundos o usa nuestro Buscador Interactivo de Compatibilidad." },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error de conexión temporal. Puedes comprobar las ranuras exactas de tu equipo en el Buscador Interactivo arriba." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[515px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#080d16] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1726] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">Asesor de Compatibilidad SSD/HDD</p>
              <p className="font-mono text-[10px] text-[#22d3ee]">QueDiscoLePongo.com · Chat IA en español</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#06b6d4] font-semibold text-[#06101b]"
                    : "mr-auto border border-white/10 bg-[#111c2d] text-slate-100"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-2xl border border-white/10 bg-[#111c2d] px-3.5 py-2 text-xs text-cyan-300">
                Verificando ranuras e interfaz...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/5 bg-[#0a1220] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-[#06b6d4]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/10 bg-[#0d1726] p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Lenovo IdeaPad 3, PS5 Slim, placa B450..."
              className="flex-1 rounded-xl border border-white/15 bg-[#060b14] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#06b6d4] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#06b6d4] px-3.5 py-2 text-xs font-extrabold text-[#06101b] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 bg-[#080d16] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl shadow-black/40 transition-transform hover:-translate-y-0.5 hover:bg-[#0d1726]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          ¿Qué disco le pongo? Chat IA
        </button>
      )}
    </div>
  );
}
