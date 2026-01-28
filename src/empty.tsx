import { TextAttributes } from "@opentui/core";

export const Empty = () => (
  <box alignItems="center" justifyContent="center" flexGrow={1}>
    <box justifyContent="center" alignItems="flex-end">
      <ascii_font font="tiny" text="ChatTUI" />
      <text attributes={TextAttributes.DIM}>Empty chat</text>
    </box>
  </box>
);
