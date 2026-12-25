import { defineControls } from "tempo-sdk/assets";
import { Button } from "../src/design-system/primitives/Button";
import { Badge } from "../src/design-system/primitives/Badge";
import { FilterChip } from "../src/design-system/components/FilterChip";
import { Input } from "../src/design-system/primitives/Input";

defineControls(Button, {
  children: { type: "text" },
  variant: { type: "select" },
  size: { type: "select" },
  loading: { type: "boolean" },
  disabled: { type: "boolean" },
  onClick: false,
  className: false,
});

defineControls(Badge, {
  children: { type: "text" },
  variant: { type: "select" },
  pulse: { type: "boolean" },
  className: false,
});

defineControls(FilterChip, {
  label: { type: "text" },
  active: { type: "boolean" },
  onClick: false,
  className: false,
});

defineControls(Input, {
  label: { type: "text" },
  hint: { type: "text" },
  error: { type: "text" },
  disabled: { type: "boolean" },
  prefix: false,
  suffix: false,
  onChange: false,
  className: false,
});
