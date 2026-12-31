import AppPage from "../../components/AppPage";
import { Kbd, Section, ShotPair, Shortcuts } from "../../components/appkit";
import { findApp } from "../../apps";

const app = findApp("flow")!;

export default function Flow() {
  return (
    <AppPage
      app={app}
      permissions={
        <p className="text-sm text-muted">
          On first launch macOS asks whether Flow may control Music. Click <strong>Allow</strong>{" "}
          — that's how Flow reads your library and plays songs. You can change it later in System
          Settings → Privacy &amp; Security → Automation.
        </p>
      }
    >
      <Section title="What it is">
        <p>
          Flow doesn't play music itself. The Music app you already have keeps playing the sound in
          the background; Flow just gives it a quicker window, search bar and mini player.
        </p>
        <p>
          Press <Kbd>⌥K</Kbd> in any app, type a song, artist or playlist, hit Return, and it plays.
          That's the whole idea.
        </p>
      </Section>

      <Section title="Why I made it">
        <p>
          Music is good at playing my library and bad at getting out of the way. I wanted to start a
          song the way I open anything else on my Mac — a keystroke, a few letters, Return — without
          clicking into an app first. So I built the front end I wanted and left the playing to Music.
        </p>
      </Section>

      <Section title="The bits I like">
        <p>
          <strong>Search from anywhere.</strong> <Kbd>⌥K</Kbd> drops a Spotlight-style bar over
          whatever you're doing. The search forgives typos and accents, so "leslie" finds
          <em> Lesley</em> and "neighborhood" finds <em>The Neighbourhood</em>.
        </p>
        <p>
          <strong>A mini player.</strong> <Kbd>⌃A</Kbd> pops up the cover and controls wherever you
          are, keeps the keyboard while it's open, and remembers where you dragged it.
        </p>
        <ShotPair
          a={{ src: "/apps/flow-search.webp", alt: "Flow's search bar over another app", caption: "Search from anywhere — ⌥K" }}
          b={{ src: "/apps/flow-mini.webp", alt: "Flow's floating mini player", caption: "Mini player — ⌃A" }}
        />
        <p>
          <strong>Colour that follows the music.</strong> Soft colour drifts behind the window,
          taken from the cover of whatever's playing. There are more themes, accent colours and a
          calm-to-vivid slider in Settings.
        </p>
      </Section>

      <Section title="The shortcuts I use most">
        <Shortcuts
          rows={[
            [<Kbd>⌥K</Kbd>, "Search and play from any app"],
            [<Kbd>⌃A</Kbd>, "Show or hide the mini player, anywhere"],
            [<span><Kbd>Space</Kbd> <Kbd>⌘→</Kbd> <Kbd>⌘←</Kbd></span>, "Play/pause, next, previous"],
            [<Kbd>⌘U</Kbd>, "See what's coming up"],
            [<Kbd>⌘,</Kbd>, "Settings — rebind any shortcut, pick themes and playlists"],
          ]}
        />
        <p className="text-[0.8125rem] text-muted">
          Every shortcut can be changed in Settings, including the two global ones.
        </p>
      </Section>
    </AppPage>
  );
}
