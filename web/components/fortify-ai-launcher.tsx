"use client";
import { useCallback, useRef, useState, type ComponentType } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

type PanelProps = { visible?: boolean; hideLauncher?: boolean; onClose?: () => void };
export function FortifyAILauncher({ inline = false }: { inline?: boolean }) {
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState(false), [visible, setVisible] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => { setVisible(false); trigger.current?.focus(); }, []);
  async function open() {
    if (busy) return;
    if (Panel) { setVisible(true); return; }
    setBusy(true); setError(false);
    try {
      const { FortifyAI } = await import("./fortify-ai");
      setPanel(() => FortifyAI); setVisible(true);
    } catch { setError(true); }
    finally { setBusy(false); }
  }
  return <>
    <button ref={trigger} type="button" className={inline ? "workspace-ai-launcher" : "fortify-ai-launcher"} onClick={() => void open()} disabled={busy} aria-busy={busy} aria-expanded={visible} aria-haspopup="dialog" aria-label={error ? "Chat could not load. Retry Halo" : "Ask Halo"}>
      <Image src="/halo-icon.png" width={18} height={18} alt="" aria-hidden="true"/><span>{busy ? "Opening…" : error ? "Retry chat" : inline ? "Ask Halo" : "Halo AI"}</span>
    </button>
    {Panel && createPortal(<Panel visible={visible} hideLauncher onClose={close}/>, document.body)}
  </>;
}
