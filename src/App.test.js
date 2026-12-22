import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  global.fetch = jest
    .fn()
    .mockResolvedValue({ ok: true, json: async () => [] });
});
afterEach(() => jest.restoreAllMocks());

test("expands projects and restores the selected view", async () => {
  render(<App />);
  expect(screen.getAllByRole("heading", { name: "ALADDIN365" })).toHaveLength(
    1,
  );
  expect(
    screen.queryByRole("heading", { name: "EVENTIVE" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /all projects/i }));
  expect(screen.getByRole("heading", { name: "EVENTIVE" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /show selected/i }));
  expect(
    screen.queryByRole("heading", { name: "EVENTIVE" }),
  ).not.toBeInTheDocument();
  await waitFor(() =>
    expect(
      screen.getByText(/article feed is unavailable/i),
    ).toBeInTheDocument(),
  );
});

test("mobile navigation closes after following a section link", async () => {
  render(<App />);
  const menu = screen.getByRole("button", { name: /menu/i });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(screen.getAllByRole("link", { name: "About" })[0]);
  expect(menu).toHaveAttribute("aria-expanded", "false");
  await waitFor(() =>
    expect(
      screen.getByText(/article feed is unavailable/i),
    ).toBeInTheDocument(),
  );
});
