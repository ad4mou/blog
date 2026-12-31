import AppPage from "../../components/AppPage";
import { Callout, Kbd, Section } from "../../components/appkit";
import { findApp } from "../../apps";

const app = findApp("alttab4code")!;

export default function AltTab4Code() {
  return (
    <AppPage
      app={app}
      downloadNote={
        <Callout>
          AltTab4Code is a modified version of{" "}
          <a href="https://github.com/lwouis/alt-tab-macos">AltTab</a> by lwouis and contributors —
          almost all of the app is their work. It's licensed{" "}
          <a href="https://github.com/ad4mou/alttab4code/blob/main/LICENCE.md">GPL-3.0</a>, the same
          as AltTab. If you don't use Zed, get{" "}
          <a href="https://alt-tab.app">the original</a> instead.
        </Callout>
      }
      permissions={
        <>
          <Callout>
            If you use the original AltTab, quit it first and turn off "Start at login" in its
            settings. Both use <Kbd>⌘⇥</Kbd>, so run only one at a time.
          </Callout>
          <p className="text-sm text-muted">
            On first launch, allow the two permissions it asks for:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
            <li>
              <strong>Accessibility</strong> — to see your windows, switch to them and detect the
              shortcuts.
            </li>
            <li>
              <strong>Screen Recording</strong> — to show a preview of each window. The previews
              never leave your Mac.
            </li>
          </ul>
        </>
      }
      extraSmallPrint={
        <p>
          AltTab4Code is <a href="https://github.com/ad4mou/alttab4code/blob/main/LICENCE.md" className="text-fg underline decoration-muted underline-offset-2">GPL-3.0</a>, built on{" "}
          <a href="https://github.com/lwouis/alt-tab-macos" className="text-fg underline decoration-muted underline-offset-2">AltTab</a> by lwouis and contributors. It keeps AltTab's optional Pro
          features (search and extra styles), free for 14 days and then AltTab may ask you to buy
          Pro — that money goes to AltTab's author, not to me.
        </p>
      }
    >
      <Section title="What it is">
        <p>
          AltTab4Code is a window switcher for people who keep many projects open at once in the{" "}
          <a href="https://zed.dev" className="underline decoration-muted underline-offset-2">Zed</a>{" "}
          editor. It's a small modification of AltTab, the free, open-source switcher for Mac — not
          something I built from scratch.
        </p>
      </Section>

      <Section title="What's different">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <Kbd>⌘⇥</Kbd> shows only your <em>last used</em> Zed window, next to your other apps, so
            ten open projects don't flood it.
          </li>
          <li>
            <Kbd>⌥⇥</Kbd> shows <em>every</em> Zed window, and nothing else.
          </li>
          <li>The project name is written in large type over each Zed window, so you can find the right one at a glance.</li>
          <li>It never updates itself and sends no crash reports.</li>
        </ul>
      </Section>

      <Section title="Why I made it">
        <p>
          I usually have a handful of Zed projects open and the normal switcher turned every one into
          an identical "Zed" tile. Finding the right project meant squinting at previews. AltTab is
          open source, so instead of asking for the feature I changed it: one window per project by
          default, the project's name written big over each. That's really all it is.
        </p>
      </Section>
    </AppPage>
  );
}
