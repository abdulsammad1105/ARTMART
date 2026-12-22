// @vitest-environment jsdom
import { it, expect } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import { Form } from "../frontend/src/shared.jsx";
it("does not enable a disabled confirmation form", () => {
  globalThis.React = React;
  render(
    React.createElement(Form, {
      save() {
        throw Error("Unexpected submission");
      },
      title: "Confirm Order",
      disabled: true,
    }),
  );
  expect(screen.getByRole("button").disabled).toBe(true);
});
