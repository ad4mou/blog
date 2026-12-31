import AppPage from "../../components/AppPage";
import { Kbd, Section, Shortcuts } from "../../components/appkit";
import { findApp } from "../../apps";

const app = findApp("deck")!;

export default function Deck() {
  return (
    <AppPage
      app={app}
      permissions={
        <p className="text-sm text-muted">
          None needed — Deck works with no permissions and never uses the network.{" "}
          <strong>Accessibility</strong> is optional: turn it on in Settings → Behaviour and Deck can
          list an app's windows, reopen minimised ones and show unread badges. It's used for nothing
          else.
        </p>
      }
    >
      <Section title="What it is">
        <p>
          Deck is a small glass dock that shows only the apps you choose. Touch the bottom edge of
          the screen and it's there; move away and it's gone, with no delay.
        </p>
        <p>
          It runs <em>next to</em> Apple's Dock and never changes its settings. No dependencies, no
          network, no permissions required.
        </p>
      </Section>

      <Section title="Why I made it">
        <p>
          I only really switch between a handful of apps, but the Dock shows everything and grows all
          day. I wanted a short, calm strip with just my few, that stayed out of sight until I asked
          for it — without giving up Apple's Dock entirely. So Deck sits alongside it.
        </p>
      </Section>

      <Section title="The bits I like">
        <p>
          <strong>You pick what shows.</strong> Left of the line, an app always shows. Right of it,
          an app only shows while it's open. Drag an icon off to remove it, or drop one from Finder
          to add it. The Trash is always last.
        </p>
        <p>
          <strong>Right-click does the rest.</strong> An app's windows (◆ marks minimised ones), Show
          All Windows, Hide and Quit. Options ▸ Assign To keeps an app on one desktop or all of them.
        </p>
        <p>
          <strong>Out of the way.</strong> <Kbd>⌃⌥D</Kbd> hides Deck completely until you press it
          again. Drag a top corner to resize it. Drop files on an app to open them with it.
        </p>
      </Section>

      <Section title="The handy ones">
        <Shortcuts
          rows={[
            ["Click", "Open an app or bring it to the front"],
            ["Drag", "Reorder, or drag an icon off to remove it"],
            ["Right-click", "Windows, Show All Windows, Hide, Quit, Assign To"],
            [<span><Kbd>⌘</Kbd>/<Kbd>⌥</Kbd>-click</span>, "Show in Finder · hide the app you came from"],
            [<Kbd>⌃⌥D</Kbd>, "Hide Deck until you press it again"],
          ]}
        />
      </Section>
    </AppPage>
  );
}
