import { DialogDemo } from "@/components/blocks/dialog-demo"
import FullCalendarPOC from "@/components/calendars/full-calendar"
import { ReactBigCalendar } from "@/components/calendars/react-big-calendar"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex flex-col gap-4 text-sm leading-loose w-full">

        <FullCalendarPOC/>
        {/* <ReactBigCalendar /> */}
      </div>
    </div>
  )
}
