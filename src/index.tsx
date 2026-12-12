import { BoxRenderable, createCliRenderer, TextAttributes } from "@opentui/core";
import { createRoot, useKeyboard, useRenderer } from "@opentui/react";
import { useState } from "react";

const renderer = await createCliRenderer();
renderer.setBackgroundColor('#f8ebeb');
const emoticons = [" :3", " 𐔌՞ ܸ.ˬ.ܸ՞𐦯", " ⚞^. .^⚟", " ⡞⠳⣄⣀⣠⠞⢷ ֹ۪", " ₊˚⊹ᰔ"]

function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState<string[]>([]);
  const [ending, setEnding] = useState(" :3");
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
        <text fg="#000" attributes={TextAttributes.DIM}>cutify your text 𑣲⋆</text>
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
        <text fg="#000">choose your ending:</text>

        <box flexDirection="row" gap={1}>
          {emoticons.map((emo) => (
            <box 
              key={emo} 
              border
              borderStyle="rounded"
              borderColor={emo === ending ? "#d16b86" : "#999999"}
              paddingLeft={1}
              paddingRight={1}
              onMouseDown={() => setEnding(emo)}
            >
              <text fg="#000">{emo}</text>
            </box>
          ))}
        </box>
        <text fg="#000">selected: {ending}</text>
        <box width={40}>
          {todos.map((todo, i) => (
            <text key={i} fg="#000">ꪆৎ {todo}{ending}</text>
          ))}
        </box>
      </box>
    </box>
  );
}

createRoot(renderer).render(<App />);