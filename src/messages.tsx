import { For, type Accessor } from "solid-js";
import type { ContextMenuProps, Message } from "./index";
import { MouseButton, MouseEvent, TextAttributes } from "@opentui/core";
import { useTerminalDimensions } from "@opentui/solid";

export const Messages = ({
  messages,
  setContextMenu,
}: {
  messages: Accessor<Message[]>;
  setContextMenu: (contextMenu: ContextMenuProps) => void;
}) => {
  function isNeighbor(i: number) {
    return i > 0 && messages()[i - 1]?.sender === messages()[i]?.sender;
  }

  const dimensions = useTerminalDimensions();

  const onMouseDown = (message: Message, event: MouseEvent) => {
    if (event.button === MouseButton.RIGHT) {
      setContextMenu({ x: event.x, y: event.y, message });
    }
  };

  return (
    <scrollbox flexDirection="column" padding={1}>
      <For each={messages()}>
        {(message, i) => (
          <box alignItems={message.sender === "user" ? "flex-end" : "flex-start"}>
            {!isNeighbor(i()) && <text attributes={TextAttributes.DIM}>{message.sender === "user" ? "You" : "Assistant"}</text>}
            <box backgroundColor="#303030" padding={1} paddingLeft={2} paddingRight={2} onMouseDown={(e) => onMouseDown(message, e)}>
              <text>{message.content}</text>
            </box>
          </box>
        )}
      </For>
    </scrollbox>
  );
};
