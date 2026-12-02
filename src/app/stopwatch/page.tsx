import { Metadata } from "next"
import StopWatch from "./stopwatch"

export const metadata: Metadata = {
  title: "Stop Watch",
  description: "Simple Stop Watch",
}

export default function Page() {
  return <StopWatch />
}
