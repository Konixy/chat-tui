import { KeyEvent, RGBA } from "@opentui/core";
import { useKeyboard } from "@opentui/solid";
import { createSignal } from "solid-js";

export const Chatbox = ({ onSend }: { onSend: (message: string) => void }) => {
  let [message, setMessage] = createSignal<string>("");

  const handleChange = (value: string) => {
    setMessage(value);
  };

  const handleKeyDown = (event: KeyEvent) => {
    if (event.name === "return" && message().length > 0) {
      onSend(message());
      setMessage("");
    }

    if (event.name === "backspace" && event.meta) {
      setMessage((msg) => msg.split(" ").slice(0, -1).join(" "));
    }
    if (event.name === "backspace" && event.ctrl) {
      setMessage("");
    }
  };

  useKeyboard(handleKeyDown);

  return (
    <box
      flexGrow={0}
      height={1}
      justifyContent="center"
      borderStyle="single"
      borderColor="gray"
      paddingBottom={1}
      paddingLeft={1}
      paddingRight={1}
      backgroundColor="#111111"
    >
      <input
        value={message()}
        focused
        placeholder="Message"
        flexGrow={1}
        onInput={handleChange}
        backgroundColor="#111111"
        placeholderColor="#555555"
      />
    </box>
  );
};
