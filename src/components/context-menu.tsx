import type { Accessor } from "solid-js";
import type { ContextMenuProps, Message } from "../index";
import { spawn } from "child_process";
import type { MouseEvent } from "@opentui/core";

export const ContextMenu = ({
  contextMenu,
  setContextMenu,
  onDeleteMessage,
}: {
  contextMenu: Accessor<ContextMenuProps | null>;
  setContextMenu: (contextMenu: ContextMenuProps | null) => void;
  onDeleteMessage: (message: Message) => void;
}) => {
  const onCopy = (event: MouseEvent) => {
    event.preventDefault();
    let proc = spawn("pbcopy");
    proc.stdin.write(contextMenu()?.message.content ?? "");
    proc.stdin.end();
    setContextMenu(null);
  };

  const onDelete = (event: MouseEvent) => {
    event.preventDefault();
    const message = contextMenu()?.message;
    setContextMenu(null);
    if (!message) return;
    onDeleteMessage(message);
  };

  return (
    <box zIndex={1000} visible={!!contextMenu()} position="absolute" left={contextMenu()?.x ?? 0} top={contextMenu()?.y ?? 0}>
      <box backgroundColor="#404040" padding={1} paddingLeft={2} paddingRight={2} flexDirection="column" gap={1}>
        <text onMouseDown={onCopy}>Copy</text>
        <text onMouseDown={onDelete}>Delete</text>
      </box>
    </box>
  );
};
