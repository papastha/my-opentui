import { createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";

function App() {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font font="tiny" text="OpenTUI" />
        <text attributes={TextAttributes.DIM}>To Do List</text>
        <box width={40} borderStyle="rounded" padding={1}>
          <input placeholder="Type something..."></input>
        </box>
      </box>
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
