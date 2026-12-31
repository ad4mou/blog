import AppPage from "../../components/AppPage";
import { Callout, Kbd, Section, Shortcuts } from "../../components/appkit";
import { findApp } from "../../apps";

const app = findApp("sift")!;

export default function Sift() {
  return (
    <AppPage
      app={app}
      downloadNote={
        <Callout>
          Sift needs <a href="https://docs.anthropic.com/en/docs/claude-code">Claude Code</a>{" "}
          installed and signed in with a paid Claude subscription — that's what does the sorting.
          Your email content is sent to Claude (Anthropic) to sort it and answer questions, just
          like using Claude Code yourself, and it counts towards your Claude usage.
        </Callout>
      }
      screenshot={
        <div className="mt-10 flex aspect-[16/10] w-full items-center justify-center rounded-lg border border-dashed border-rule text-center text-sm text-muted">
          <span>
            Screenshot coming soon.
            <br />
            (Real inboxes stay private — I'll add a shot of the demo mailbox.)
          </span>
        </div>
      }
      permissions={
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted">
          <li>
            <strong>Full Disk Access</strong> (System Settings → Privacy &amp; Security): this is how
            Sift reads Mail's local data. It only reads, never writes to it.
          </li>
          <li>
            <strong>Automation</strong>: allow "Sift wants to control Mail", used to send, archive,
            flag and mark as read.
          </li>
          <li>
            <strong>Notifications</strong> (optional): alerts for important mail and verification
            codes.
          </li>
        </ol>
      }
    >
      <Section title="What it is">
        <p>
          Sift doesn't talk to mail servers. It reads <strong>Mail.app</strong>'s local store — Mail
          keeps running hidden as the sync engine — and puts a fast, keyboard-first interface on top,
          with every account (iCloud, Gmail, Outlook, Exchange…) in one place.
        </p>
        <p>
          Claude sorts the lot through your Claude subscription. No API keys, no IMAP passwords, no
          server of mine in the middle.
        </p>
      </Section>

      <Section title="Why I made it">
        <p>
          I get a lot of email and almost none of it needs me. I wanted an inbox that quietly put the
          three things that matter at the top and filed the rest, instead of one that made me do it.
          Mail already syncs everything perfectly, so I left that alone and built the reading and
          sorting I wanted on top.
        </p>
      </Section>

      <Section title="The bits I like">
        <p>
          <strong>A quick bar from anywhere.</strong> <Kbd>⌥M</Kbd> opens a search bar that, before
          you type, shows fresh verification codes (<Kbd>↩</Kbd> copies one), mail that just arrived
          and your latest important mail.
        </p>
        <p>
          <strong>Home is just what matters.</strong> It shows unread important mail as cards;
          everything else is filed into Work &amp; People, Security, Info and Noise.
        </p>
        <p>
          <strong>An assistant that can read all of it.</strong> <Kbd>⌘⇧B</Kbd> — ask "when is my
          next flight?" or "every reply to my job applications" and it searches your mail and answers.
        </p>
      </Section>

      <Section title="How it sorts">
        <p className="text-muted">
          Free rules go first — your own sender rules, obvious bulk mail and verification codes, all
          detected on your Mac in about a second. Claude handles the rest in small batches, following
          plain-English instructions you write, and returns a category, whether it's important and a
          one-line summary. When you move a message, Sift learns from it.
        </p>
      </Section>

      <Section title="The shortcuts I use most">
        <Shortcuts
          rows={[
            [<Kbd>⌥M</Kbd>, "Quick bar from any app"],
            [<Kbd>⌘K</Kbd>, "Search every account and folder, any year"],
            [<Kbd>⌘⇧B</Kbd>, "Ask the assistant about your mail"],
            [<span><Kbd>E</Kbd> <Kbd>R</Kbd> <Kbd>F</Kbd></span>, "Archive, read/unread, flag"],
            [<Kbd>⌘N</Kbd>, "New email (⌘↩ sends, with a few seconds to undo)"],
          ]}
        />
      </Section>
    </AppPage>
  );
}
