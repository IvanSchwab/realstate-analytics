import { render, screen } from "@testing-library/react";
import App from "../App";

test("renders RealState Analytics title", () => {
  render(<App />);
  expect(screen.getByText("RealState Analytics")).toBeInTheDocument();
});
