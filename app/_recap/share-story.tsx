import { useState } from "react";
import { releases, totalUpdates } from "./sample";
import { Copy, Share, X } from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";

export function ShareStory({ plan }: { plan: string }) {
  const lines = [
    `In 2026, my team shipped ${totalUpdates} updates across ${releases.projects} projects.`,
    "I ran my first 10K and spent time in the mountains.",
    `My goal for 2027: ${plan}`,
  ];
  const [selected, setSelected] = useState<number[]>([]);
  const [status, setStatus] = useState("");
  const preview = lines.filter((_, i) => selected.includes(i)).join("\n\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(preview);
      setStatus("Copied");
    } catch {
      setStatus("Select the preview to copy manually.");
    }
  }

  return (
    <Dialog
      onOpenChange={() => {
        setStatus("");
        setSelected([]);
      }}
    >
      <DialogTrigger className="primary">
        Share story <Share size={16} />
      </DialogTrigger>
      <DialogBackdrop className="backdrop" />
      <DialogContent className="panel">
        <DialogClose className="close" aria-label="Close">
          <X size={20} />
        </DialogClose>
        <DialogTitle>Share your story</DialogTitle>
        <DialogDescription>
          Choose what to include. Journal entries stay private.
        </DialogDescription>
        {lines.map((line, i) => (
          <label key={line}>
            <input
              type="checkbox"
              checked={selected.includes(i)}
              onChange={(e) => {
                setSelected(
                  e.target.checked
                    ? [...selected, i]
                    : selected.filter((n) => n !== i),
                );
                setStatus("");
              }}
            />
            {line}
          </label>
        ))}
        <p className="preview">
          {preview || "Select a moment to preview your story."}
        </p>
        <button className="primary" disabled={!preview} onClick={copy}>
          <Copy size={16} /> Copy story
        </button>
        <span role="status">{status}</span>
      </DialogContent>
    </Dialog>
  );
}
