import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";

let observe;
let disconnect;
let intersectionCallback;
let idleCallback;

beforeEach(() => {
  observe = jest.fn();
  disconnect = jest.fn();
  window.scrollY = 0;
  idleCallback = undefined;
  Object.defineProperty(document, "readyState", { configurable: true, value: "complete" });
  window.requestIdleCallback = jest.fn(callback => { idleCallback = callback; return 1; });
  window.cancelIdleCallback = jest.fn();
  global.fetch = jest.fn().mockResolvedValue({ ok: true, blob: async () => new Blob(["video"]) });
  URL.createObjectURL = jest.fn(() => "blob:hero-video");
  URL.revokeObjectURL = jest.fn();
  HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
  HTMLMediaElement.prototype.pause = jest.fn();
  // jsdom fires volumechange synchronously while React is mounting a video.
  // Model its muted property without dispatching browser media events.
  const mutedValues = new WeakMap();
  Object.defineProperty(HTMLMediaElement.prototype, "muted", {
    configurable: true,
    get() { return mutedValues.get(this) ?? false; },
    set(value) { mutedValues.set(this, value); },
  });
  window.matchMedia = jest.fn(() => ({
    matches: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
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

test("plays a silent inline hero loop and lets the reader pause and resume it", async () => {
  const { container } = renderHome();
  const video = container.querySelector("#top video");
  expect(video).not.toHaveAttribute("src");
  expect(fetch).not.toHaveBeenCalled();
  await act(async () => idleCallback());
  expect(video).toHaveAttribute("src", "blob:hero-video");
  expect(video).toHaveAttribute("poster", expect.stringContaining("hero-poster.jpg"));
  expect(video.muted).toBe(true);
  expect(video.loop).toBe(true);
  expect(video).toHaveAttribute("playsinline");
  expect(video.play).toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Pause background video" }));
  expect(video.pause).toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Play background video" }));
  expect(video.play).toHaveBeenCalledTimes(2);
});

test("waits for page load and idle time, keeping the poster until the download is complete", async () => {
  Object.defineProperty(document, "readyState", { configurable: true, value: "loading" });
  let finishDownload;
  fetch.mockImplementation(() => new Promise(resolve => { finishDownload = resolve; }));
  const { container, unmount } = renderHome();
  const video = container.querySelector("#top video");
  expect(idleCallback).toBeUndefined();
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.load(window);
  expect(fetch).not.toHaveBeenCalled();
  act(() => { idleCallback(); });
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining("hero.mp4"), {
    signal: expect.any(AbortSignal), priority: "low",
  });
  expect(video).not.toHaveAttribute("src");
  expect(video).toHaveAttribute("poster");
  expect(video.play).not.toHaveBeenCalled();
  await act(async () => finishDownload({ ok: true, blob: async () => new Blob(["video"]) }));
  expect(video).toHaveAttribute("src", "blob:hero-video");
  unmount();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:hero-video");
});

test("uses the poster without downloading the video when reduced motion is preferred", () => {
  window.matchMedia.mockReturnValue({
    matches: true,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  });
  const { container } = renderHome();
  const video = container.querySelector("#top video");
  expect(video).not.toHaveAttribute("src");
  expect(video).not.toHaveAttribute("autoplay");
  expect(video).toHaveAttribute("poster");
  expect(video.play).not.toHaveBeenCalled();
  expect(fetch).not.toHaveBeenCalled();
  expect(screen.queryByRole("button", { name: "Pause background video" })).not.toBeInTheDocument();
});

test("keeps the page and poster usable if the background download fails", async () => {
  fetch.mockRejectedValue(new Error("Offline"));
  const { container } = renderHome();
  await act(async () => idleCallback());
  expect(container.querySelector("#top video")).not.toHaveAttribute("src");
  expect(container.querySelector("#top video")).toHaveAttribute("poster");
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Pause background video" })).not.toBeInTheDocument();
});

test("renders the complete redesigned portfolio and its local project link", () => {
  const { container } = renderHome();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Senior ML Engineer,Computer Vision Researcher",
  );
  expect(container.querySelectorAll("main section")).toHaveLength(7);
  expect(within(container.querySelector("#teaching")).getByRole("heading", { name: "Teaching & Talks" })).toBeInTheDocument();
  expect(container.querySelectorAll("#presentations li")).toHaveLength(6);
  expect(container.querySelectorAll("#teaching details ul li")).toHaveLength(8);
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
  expect(observe).toHaveBeenCalledTimes(7);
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
