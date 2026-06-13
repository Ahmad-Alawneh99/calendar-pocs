'use client'
import FullCalendar from '@fullcalendar/react'
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import bootstrap5Plugin from '@fullcalendar/bootstrap5';
import { useRef, useState } from 'react';
import { DialogDemo } from '../blocks/dialog-demo';

export default function FullCalendarPOC() {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const calendarRef = useRef<FullCalendar>(null);
  const [currentSelection, setCurrentSelection] = useState<{start: Date, end: Date}>();

  const createEvent = () => {
    calendarRef.current?.getApi().addEvent(currentSelection!);

    calendarRef.current?.getApi().addEvent({
      
    });
  }

  return (
    <>
      <FullCalendar
        plugins={[timeGridPlugin, interactionPlugin, bootstrap5Plugin]}
        height="800px"
        selectable={true}
        select={(data) => {
          setDialogOpen(true);
          setCurrentSelection({start: data.start, end: data.end})
          console.log('click', data);
        }}
        eventClick={(eventClickArg) => {
          eventClickArg.event.remove();
        }}
        initialView="timeGridWeek"
        themeSystem="bootstrap5"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'timeGridWeek,timeGridDay'
        }}
        ref={calendarRef}
      />
      <DialogDemo isDialogOpen={isDialogOpen} setDialogOpen={setDialogOpen} onConfirm={createEvent} onCancel={() => calendarRef.current?.getApi().unselect()} />
    </>

  )
}