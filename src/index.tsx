import { BoxRenderable, createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { useState } from "react";

const renderer = await createCliRenderer();
renderer.setBackgroundColor('#f8ebeb');

function App() {
  const [value, setValue] = useState("");
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font font="tiny" text="OpenTUI" />
        <text attributes={TextAttributes.DIM}>To Do List</text>
        <box width={40} borderStyle="rounded" padding={1}>
          <input placeholder="Type something..."></input>
        </box>
        <text>you typed: {value}</text>
      </box>
    </box>
  );
}

createRoot(renderer).render(<App />);
