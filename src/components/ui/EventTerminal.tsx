interface EventTerminalProps {
  events: string[];
}

export function EventTerminal({ events }: EventTerminalProps) {
  return (
    <aside className="event-terminal" aria-label="Terminal de eventos">
      {events.map((event, index) => (
        <p key={`${index}-${event}`}>{event}</p>
      ))}
    </aside>
  );
}
