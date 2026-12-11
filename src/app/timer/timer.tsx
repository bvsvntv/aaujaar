"use client"

import SectionHeader from "@/components/common/section-header"
import { Button } from "@/components/ui/button"
import { CirclePause, Play, RotateCcw } from "lucide-react"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Timer() {
  const [hours, setHours] = useState<string>("00")
  const [minutes, setMinutes] = useState<string>("00")
  const [seconds, setSeconds] = useState<string>("00")

  function handleReset() {
    setHours("00")
    setMinutes("00")
    setSeconds("00")
  }

  function handleTimeChange(value: string, setter: (value: string) => void) {
    if (value === "") {
      setter("")
      return
    }

    const number = Number(value)

    if (number >= 0 && number <= 59) {
      setter(value)
    }
  }

  return (
    <div className="mt-8 p-2">
      <SectionHeader header="Timer" description="Simple Timer" />

      <div className="mx-auto mt-8 w-full">
        <div className="flex gap-2 space-y-6">
          <Field>
            <FieldLabel htmlFor="timer-hour" className="text-base sm:text-lg">
              Hours
            </FieldLabel>
            <Input
              id="timer-hour"
              min={0}
              value={hours}
              onChange={(e) => handleTimeChange(e.target.value, setHours)}
              className="h-14 rounded-lg text-center text-base sm:h-16 sm:text-xl"
              type="number"
              placeholder="00"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="timer-minute" className="text-base sm:text-lg">
              Minutes
            </FieldLabel>
            <Input
              id="timer-minute"
              min={0}
              max={59}
              value={minutes}
              onChange={(e) => handleTimeChange(e.target.value, setMinutes)}
              className="h-14 rounded-lg text-center text-base sm:h-16 sm:text-xl"
              type="number"
              placeholder="00"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="timer-second" className="text-base sm:text-lg">
              Seconds
            </FieldLabel>
            <Input
              id="timer-second"
              min={0}
              max={59}
              value={seconds}
              onChange={(e) => handleTimeChange(e.target.value, setSeconds)}
              className="h-14 rounded-lg text-center text-base sm:h-16 sm:text-xl"
              type="number"
              placeholder="00"
            />
          </Field>
        </div>

        <div className="flex h-52 items-center justify-center rounded-lg border border-input px-4 sm:h-60 lg:h-64">
          <div className="flex items-end">
            <h1 className="text-8xl font-bold tracking-tight text-foreground sm:text-9xl lg:text-[150px]">
              {hours.padStart(2, "0")}:{minutes.padStart(2, "0")}
            </h1>
            <span className="mb-4 ml-2 text-2xl text-foreground sm:text-3xl">
              {seconds.padStart(2, "0")}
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
            onClick={handleReset}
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
