import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("home page", () => {
  it("introduces the project and its focus areas", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "See the game in context.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Match context" }),
    ).toBeInTheDocument();
  });
});
