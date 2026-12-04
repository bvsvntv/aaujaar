import SectionHeader from "@/components/common/section-header"
import { Button } from "@/components/ui/button"
import { CirclePause, Play, RotateCcw } from "lucide-react"

export default function StopWatch() {
  return (
    <div className="mt-8 p-2">
      <SectionHeader header="Stop Watch" description="Simple Stop Watch" />

      <div className="mx-auto mt-8 w-full">
        <div className="flex h-52 items-center justify-center rounded-lg border border-input px-4 sm:h-60 lg:h-64">
          <div className="flex items-end">
            <h1 className="text-8xl font-bold tracking-tight text-foreground sm:text-9xl lg:text-[150px]">
              00:00
            </h1>
            <span className="mb-4 ml-2 text-2xl text-foreground sm:text-3xl">
              00s
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
          <Button
            variant="outline"
            className="h-14 rounded-lg text-base sm:h-16 sm:text-lg"
          >
            <Play className="size-5 sm:size-6" /> Start
          </Button>

          <Button
            variant="outline"
            className="h-14 rounded-lg text-base sm:h-16 sm:text-lg"
          >
            <CirclePause className="size-5 sm:size-6" /> Stop
          </Button>

          <Button
            variant="destructive"
            className="h-14 rounded-lg text-base sm:h-16 sm:text-lg"
          >
            <RotateCcw className="size-5 sm:size-6" /> Reset
          </Button>
        </div>
      </div>
    </div>
  )
}
