"use client"

import SectionHeader from "@/components/common/section-header"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { BrushCleaning, Copy } from "lucide-react"
import { useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { toast } from "sonner"

export default function MarkdownEditor() {
  const [input, setInput] = useState<string>("")

  function handleClear() {
    setInput("")
    toast.success("Everything cleared!")
  }

  async function handleCopy() {
    if (!input) {
      toast.warning("Nothing to copy!")
      return
    }

    try {
      await navigator.clipboard.writeText(input)
      toast.success("Copied to clipboard!")
    } catch {
      toast.error("Failed to copy!")
    }
  }

  return (
    <div className="mt-8 p-2">
      <SectionHeader
        header="Markdown Editor"
        description="Edit & Preview Markdown."
      />

      <div className="flex justify-end space-x-2">
        <Button onClick={handleClear} variant="secondary" size="icon">
          <BrushCleaning />
        </Button>

        <Button onClick={handleCopy} variant="secondary" size="icon">
          <Copy />
        </Button>
      </div>

      <section className="mt-4 flex min-w-0 flex-col gap-4 sm:flex-row">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-w-0 flex-1"
          spellCheck={false}
        />

        <div className="min-h-[min(24rem,65dvh)] max-h-[75dvh] min-w-0 flex-1 overflow-y-auto rounded-lg border px-2.5 py-2">
          <div className="prose max-w-none break-words">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{input}</ReactMarkdown>
          </div>
        </div>
      </section>
    </div>
  )
}
