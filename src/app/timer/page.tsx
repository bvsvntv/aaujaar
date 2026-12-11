import { Metadata } from "next"
import Timer from "./timer"

export const metadata: Metadata = {
  title: "Timer",
  description: "Simple Timer",
}

export default function Page() {
  return <Timer />
}
