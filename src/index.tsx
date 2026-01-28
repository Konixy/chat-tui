import { Chatbox } from "./chatbox";
import { Empty } from "./empty";
import { render, useRenderer } from "@opentui/solid";
import { Messages } from "./messages";
import { createSignal, onMount } from "solid-js";
import { ContextMenu } from "./components/context-menu";

export type Message = {
  id: number;
  content: string;
  sender: string;
};

export type ContextMenuProps = {
  x: number;
  y: number;
  message: Message;
};

render(() => {
  let [messages, setMessages] = createSignal<Message[]>([]);
  let [contextMenu, setContextMenu] = createSignal<ContextMenuProps | null>(null);
  let renderer = useRenderer();

  const handleSend = (message: string) => {
    setMessages((prev) => [...prev, { id: prev.length + 1, content: message, sender: "user" }]);
  };

  onMount(() => {
    // renderer.console.show();
  });

  const handleDeleteMessage = (message: Message) => {
    setMessages((prev) => prev.filter((m) => m.id !== message.id));
  };

  return (
    <box flexDirection="column" flexGrow={1} backgroundColor="#111111">
      {messages().length === 0 ? <Empty /> : <Messages messages={messages} setContextMenu={setContextMenu} />}
      <Chatbox onSend={handleSend} />
      <ContextMenu contextMenu={contextMenu} setContextMenu={setContextMenu} onDeleteMessage={handleDeleteMessage} />
    </box>
  );
});
