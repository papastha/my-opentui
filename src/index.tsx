import { BoxRenderable, createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot, useKeyboard, useRenderer } from "@opentui/react";
import { useState } from "react";

const renderer = await createCliRenderer();
renderer.setBackgroundColor('#f8ebeb');

function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState<string[]>([]);
  const renderer = useRenderer();

  useKeyboard((key) => {
    if (key.name === "escape") {
      renderer.destroy();
    }
  });

  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font color="#000" font="tiny" text="OpenTUI" />
        <text fg="#000" attributes={TextAttributes.DIM}>:3ify your text 𑣲⋆</text>
        <box width={40} borderStyle="rounded" padding={1}>
          <input placeholder="Type something..."
            value={value}
            onInput={setValue}
            onSubmit={() => {
              if (!value.trim()) return;
              setTodos([...todos, value]);
              setValue("");
            }}
            focused
            textColor="#000"
          />
        </box>
        <box width={40}>
          {todos.map((todo, i) => (
            <text key={i} fg="#000">ꪆৎ {todo} :3</text>
          ))}
        </box>
      </box>
    </box>
  );
}

createRoot(renderer).render(<App />);