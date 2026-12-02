import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content max-h-[75dvh] min-h-[min(24rem,65dvh)] w-full max-w-full min-w-0 overflow-y-auto rounded-lg border px-2.5 py-2 text-base outline-none placeholder:text-muted-foreground md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
