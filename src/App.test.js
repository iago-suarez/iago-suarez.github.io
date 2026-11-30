import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";

let observe;
let disconnect;
let intersectionCallback;

beforeEach(() => {
  observe = jest.fn();
  disconnect = jest.fn();
  window.scrollY = 0;
  window.IntersectionObserver = jest.fn((callback) => {
    intersectionCallback = callback;
    return { observe, disconnect };
  });
});

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
}

test("renders the complete redesigned portfolio and its local project link", () => {
  const { container } = renderHome();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Staff ML EngineerComputer Vision Researcher",
  );
  expect(container.querySelectorAll("main section")).toHaveLength(8);
  expect(container.querySelectorAll("#publications article")).toHaveLength(8);
  expect(container.querySelectorAll("#projects img")).toHaveLength(6);
  expect(container.querySelector("#contact")).toHaveTextContent(
    "iagosuarz@gmail.com",
  );
  expect(container.querySelector('a[href="/elsed"]')).toHaveTextContent(
    "Project page",
  );
  expect(
    container.querySelectorAll('a[href*="readdy.ai"], img[src*="new_look"]'),
  ).toHaveLength(0);
  expect(observe).toHaveBeenCalledTimes(8);
});

test("opens the mobile menu, closes it after navigation, and supports Escape", () => {
  renderHome();
  const toggle = screen.getByRole("button", { name: "Toggle menu" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  const menu = document.getElementById("mobile-navigation");
  expect(within(menu).getByRole("link", { name: "Resume" })).toHaveAttribute(
    "href",
    expect.stringContaining("iago_suarez_resume.pdf"),
  );
  fireEvent.click(within(menu).getByRole("link", { name: "Education" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  fireEvent.keyDown(window, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();
});

test("updates the header and active navigation as the reader scrolls", () => {
  const { container } = renderHome();
  expect(container.querySelector("header")).toHaveClass("bg-transparent");
  window.scrollY = 100;
  fireEvent.scroll(window);
  expect(container.querySelector("header")).toHaveClass("bg-background-50/90");
  act(() =>
    intersectionCallback([
      { isIntersecting: true, target: { id: "education" } },
    ]),
  );
  expect(
    within(screen.getByRole("navigation")).getByRole("link", {
      name: "Education",
    }),
  ).toHaveAttribute("aria-current", "location");
});

test("cleans up observers and the homepage scroll style when navigating away", () => {
  const { unmount } = renderHome();
  expect(document.documentElement).toHaveClass("home-active");
  unmount();
  expect(document.documentElement).not.toHaveClass("home-active");
  expect(disconnect).toHaveBeenCalledTimes(1);
});

test("keeps the ELSED project and its embedded demo reachable through the app router", () => {
  const { container } = render(<App />);
  fireEvent.click(container.querySelector('a[href="/elsed"]'));
  expect(
    screen.getByRole("heading", {
      name: "ELSED: Enhanced Line SEgment Drawing",
    }),
  ).toBeInTheDocument();
  expect(container.querySelector("iframe")).toHaveAttribute(
    "src",
    expect.stringContaining("elsed_js/index.html"),
  );
  expect(document.documentElement).not.toHaveClass("home-active");
});
