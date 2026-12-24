# The Andorra Code GitHub App

Andorra Code works with GitHub through the GitHub CLI (`gh`) on your computer, signed in as you. That
keeps working whether or not you use the App. The **Andorra Code** GitHub App adds three things on top:

- **Instant pull request updates.** When a review, a comment, a check or a merge happens on a pull
  request a task is watching, GitHub tells Andorra's service, and your computer hears about it within
  about 30 seconds. Without the App, Andorra Code asks GitHub about each watched pull request once a
  minute through `gh`. With it, an idle pull request costs your `gh` a check every 10 minutes instead.
- **Replies from the App's bot.** When the agent replies to a review comment, resolves or reopens a
  conversation, or comments on its pull request, the reply appears as **andorra-code[bot]** instead of
  as you. You can turn this off and keep replying as yourself (see
  [Agent replies on pull requests](#agent-replies-on-pull-requests)).
- **Asking from GitHub.** Mention **@andorra-code** in a comment on your task's pull request, and that
  task's agent reads the comment and does what it asks (see
  [Mentioning @andorra-code on a pull request](#mentioning-andorra-code-on-a-pull-request)).

- **Repositories on Cloud.** On [Cloud](https://andorracode.com/docs), the Project menu lists the repositories
  the App can reach for you. Choosing one clones it there, and Git on Cloud pulls and pushes it without a
  password or key of yours. A task there can also open a pull request for its work and read the
  repository's issues and checks (see [Repositories on Cloud](#repositories-on-cloud)).

Everything you do yourself, in the PR tab or anywhere else, still goes through `gh` as you. On your own
computers the App never writes code, and Andorra's service never approves, merges or edits a pull
request. Your Cloud machine is the one exception: in a repository you chose there, a task can push, and
can use GitHub with the permissions below, never beyond what your own GitHub account may do in that
repository. It does so as you (see [Who a Cloud task is on GitHub](#who-a-cloud-task-is-on-github)).

## What it can access, and why

The App asks for repository permissions only, never for organization or account permissions. GitHub
shows these on the install page.

| Permission | Access | What Andorra Code uses it for |
| --- | --- | --- |
| Metadata | Read | Required by GitHub for every App. Repository names and ids, and whether a repository is private, so the service knows which repositories it covers. |
| Pull requests | Read and write | Hearing about pull request events (opened, updated, reviewed, merged, closed), and posting the agent's replies to review comments and its pull request comments as the bot. Also the bot's eyes reaction on a comment in which you ask for the agent. On your **Cloud** machine, a task opens and updates pull requests with it in a repository you chose there. |
| Contents | Read and write | **Two uses.** Andorra's service resolves (or reopens) review conversations with it: GitHub requires this permission, together with Pull requests: write, before an App may mark a review conversation resolved or unresolved. And your own **Cloud** machine clones, pulls and pushes a repository you chose there with it (see [Repositories on Cloud](#repositories-on-cloud)). Nothing else can push with it: the service itself offers no way to change code, branches or files, no token goes to any machine but your Cloud, and on your own computers your pushes keep using your own git credentials. |
| Issues | Read | Hearing about comments in a pull request's conversation. GitHub delivers those as issue comment events, which need this permission. |
| Checks | Read | Hearing when a pull request's checks finish. |
| Commit statuses | Read | Hearing about commit statuses that other services set on a pull request. |

Pull requests: write would also let an App approve a pull request or request changes. Andorra's
service has no way to do either, or to merge, close or edit a pull request. A task on your Cloud machine
is different: where your GitHub account can push, it holds these permissions for the repository you
chose, so what it does there (opening, editing, commenting on, reviewing, closing or merging a pull
request) is up to the task you gave it, and appears on GitHub as done by you, or by the Andorra Code
App until you have reconnected (see [Who a Cloud task is on GitHub](#who-a-cloud-task-is-on-github)). On
Cloud, Issues, Checks and Commit statuses are readable by a task as well.

The App does not ask for Actions, Administration, Workflows or organization Members.

### Approving new permissions

When a new version of the App asks for another permission, GitHub does not grant it on its own. The installation's owner approves it: you, for an installation on
your own account, or an owner of the organization for an installation on an organization.

1. GitHub emails the owner about the request. In **Settings → GitHub**, the installation shows "Approve
   the App's new permissions on GitHub"; that link, or **Manage on GitHub**, opens the installation's
   page on GitHub. (On github.com it is under **Settings → Applications → Installed GitHub Apps** for
   your account, or the organization's **Settings → GitHub Apps**; choose **Configure** beside Andorra
   Code.)
2. GitHub shows the permissions the App now asks for. Review them and accept the new permissions.

Until the owner accepts, the installation keeps the permissions it had and everything else works as
before. Only what needs the new permission waits.

### Who sees what

The App is installed on an account (yours or an organization), not on a person. One installation on an
organization serves every member who connects GitHub, whoever installed it. Andorra's service checks
each person against GitHub separately:

- You get updates only for pull requests in repositories your GitHub account can read.
- The bot writes only on a pull request in a repository where your GitHub account can write, and only
  on a pull request your own task is tracking.
- For a private repository you cannot read, the service tells you nothing, not even whether the App
  is installed there.
- The Project menu on Cloud lists a private repository only when your GitHub account can read it, and
  Cloud can push only where your GitHub account can push.

Access is checked again at least every 12 hours, so losing access to a repository stops its updates
within that time.

## What Andorra stores

Andorra's service keeps no pull request text, no comment text, no code and no check output. It keeps
one GitHub credential of yours, so that your Cloud machine can act as you: the authorization GitHub
issues when you connect, encrypted under a key that only the two parts of the service that use it can
reach, and deleted when you disconnect. The tokens it gives your Cloud machine for a repository are made
from it when Git or a task there asks; the service keeps each one, encrypted, only until it expires.
When the bot replies for the agent, the reply's text passes through the service on
its way to GitHub; it is neither stored nor logged. When a pull request comment mentions the bot, the
service reads the comment only to find the mention; that text is neither stored nor logged either.

| What | Why | How long |
| --- | --- | --- |
| Your GitHub user id and login, and when you connected | To link your Andorra account to your GitHub account | Until you disconnect, revoke the App on GitHub, or connect a different GitHub account |
| Each installation of the App: the account's name and id, whether it is an organization, whether it covers all or selected repositories, whether it is suspended, and the permissions granted | To know which repositories the App covers | Until the App is uninstalled from that account; then only the installation's id, for 7 days, so that a late message from GitHub cannot bring it back |
| Which installation covers a repository, the repository's id, name and private flag, and your access level on it | To answer quickly without asking GitHub every time | Checked with GitHub again after an hour; kept at most 30 days |
| The pull requests your computers are watching (owner, repository, number, and when your access was last checked), with a random id for each computer | To send each computer updates about its own pull requests | 3 days, renewed while you watch them |
| Which pull requests a commit belongs to | To match check results to pull requests | 30 days |
| Update notices: which pull request changed, the kind of change, the login of whoever made it, the head commit, and the time. When you mention the bot in a comment on a pull request your task tracks, a notice for you alone also holds GitHub's id for that comment, a link to it, and when it was written. Never any text. | Your computer collects them | 7 days |
| GitHub's ids for the events it sent | To ignore an event GitHub sends twice | 4 days |
| GitHub's ids for events that failed to arrive and were asked for again, and how far through GitHub's list of sent events the service has checked | To recover an event GitHub could not deliver the first time | 3 days; the position is overwritten each time it moves on |
| When each of your computers last collected its notices (and, while it collects several pages, where it is up to) | To keep each computer to one collection every 10 seconds | 1 day |
| A record of each bot write: the repository's id, the pull request, the action, the id GitHub gave what was written, and the time. Never the text. | To know what the bot did, and for whom | 90 days |
| Each bot write request's own id and the answer it got: the bot's name and a link to what it posted, or why nothing was posted. Never the text. | So that a request your computer sends again (after a dropped connection) gets the first answer instead of posting twice | 10 minutes |
| A one-time code while you connect | To finish connecting your account | 10 minutes |
| The authorization GitHub issues when you connect (a token good for 8 hours and the token that renews it), encrypted | So that your Cloud machine acts as you on GitHub | Until you disconnect, revoke the App on GitHub, or connect a different GitHub account; at most 6 months without being used |
| The token made for your Cloud machine for one repository, encrypted | So that Git and tasks there are not slowed by asking GitHub for a new one every time | Until it expires, at most 8 hours |
| Counters for rate limits, among them how many times comments on each pull request (by its repository's id and number) asked for the agent in the hour, in all and for each Andorra account | To keep within GitHub's limits and Andorra's | At most twice the length of their counting window (an hour's counter, two hours) |

Your computer keeps, in the `github-app` folder of your Andorra Code configuration home, a random id for
itself, its place in the list of notices, which of its watched pull requests the App covers (so
that every Andorra Code window and command line on the computer agrees), the ids of the comments
mentioning the bot that it has already acted on, for 8 days, so that none wakes a task twice, and the
ids and links of the replies and comments the agent posted in the last 2 hours, so that none of them wakes
its own task. Never their text.

Each computer also sends Andorra a bounded operational report about the App once an hour while it watches pull requests. The report itself holds only counts and durations: how many pull requests it watched and how many `gh` calls it made for them, by whether the App covered them. It goes with the same operational details as the rest of operational telemetry (a random id for the installation, the app version, the operating system and the plan) and never names a repository, pull request, login or link. Because it contains no user content or identifiers, it is collected automatically across all plans whenever you are signed in and watching pull requests. Nothing is counted or sent while you are signed out of Andorra or the App is switched off on that computer.

## Installing and connecting

You need an Andorra account (sign in from **Settings → General**) and the desktop app.

1. Open **Settings → GitHub** and choose **Connect GitHub**. It is the only button, whether or not
   Andorra Code is installed anywhere yet.
2. GitHub asks you to authorize Andorra Code. This proves to Andorra which GitHub account is yours.
   Andorra uses that permission to read your login and the installations you can see, and keeps the
   authorization GitHub issues, encrypted, so that your Cloud machine can act as you (see
   [What Andorra stores](#what-andorra-stores)). It is used for nothing else.
3. If Andorra Code is not installed on any account you can see, your browser goes on to GitHub's page
   for installing it. Choose the account to install it on, and the repositories. **Only select
   repositories** is recommended: the App then hears only about the repositories you pick. If it is
   installed already, for example by an owner of your organization, this step is skipped.
4. The browser shows "Connected @your-login to the Andorra account …". Close the tab. Within a few
   seconds **Settings → GitHub** shows **Connected as @your-login** and where the App is installed.

If the page waits for two minutes without hearing back, it says "Not connected yet. If GitHub showed an
error, try again." Choose **Connect GitHub** again. It also checks again whenever you come back to the
window.

**The App is already installed on your organization.** An organization owner may have installed it
already. That covers the organization's pull requests, but each person still connects their own
account once, with the same **Connect GitHub**: GitHub asks you to authorize Andorra Code, and
nothing is installed again.

**Installing on another account.** When you are connected, **Install on another account…** opens
GitHub's install page, for example to add your organization. Installing on an organization needs an
owner of that organization, or their approval of your request.

**Changing which repositories it covers.** **Manage on GitHub** beside an installation opens its page
on GitHub, where you can add or remove repositories, approve new permissions, or uninstall it.

### How you can tell it is working

Nothing about the PR tab changes for a covered pull request, except that it shows new reviews, comments
and checks sooner. For a pull request in a repository the App is not installed on, the PR tab says
"Install Andorra Code on owner/repo for instant updates", with a link to install it there. Choose the
**×** beside it to stop suggesting it for that repository. The line goes away once the App covers the
repository (Andorra Code notices within about 15 minutes of the install), and it is never shown for a
merged or closed pull request.

## Agent replies on pull requests

**Settings → GitHub → Agent replies on pull requests** chooses who the agent's writes on GitHub appear
as:

- **As andorra-code[bot]** (the default). The agent's replies to review comments, the conversations it
  resolves or reopens, and its pull request comments are made by Andorra's service as the App's bot, on
  pull requests the App covers. The replies carry no footer; Andorra's record says which account's task
  asked for each one. On a pull request the App does not cover, or when the service did not make the
  write (it is unreachable, a rate limit was reached, or GitHub refused it), the agent posts through
  `gh` as you, and says so. When the service cannot tell whether GitHub took the write (GitHub failed
  with a server error, or no answer came within 25 seconds), the agent says the reply may not have
  posted, and does not post it again through `gh`, so it never appears twice.
- **As me.** The agent always posts through `gh` as you, as it did before the App.

When the task's permission mode asks before the agent changes a pull request on GitHub, the request
names who the reply, resolution or comment will post as.

Either way, the agent's commits and pushes use your own git credentials, and the commits stay yours.
The choice is kept on this computer, in `config.json` as `github.app.agentWrites` (`bot` or `me`).

## Monitoring a pull request from a task

The agent can call `pull_request` with `action: "await_review"` to monitor a tracked PR in its
current run. The result reports new code-review comments with advisory labels, along with
changes to reactions on the PR's opening post that other accounts made; the chosen reviewer's own
reactions (its 👀 pickup, a stale reaction it takes back) are recorded without waking the agent.
Andorra One labels comments when configured,
with a deterministic fallback. The engine reads reaction activity and verifies the code reviewer's approval
against the current commit. This wait works with `gh` on PRs both with and without GitHub App coverage.

The wait itself never posts. When your code reviewer (Codex unless you chose another, see below)
shows nothing for the head commit for two minutes (no reaction on the pull request or on any
comment, no review, no comment, and nobody has asked it), the wait ends and says the reviewer did
not pick the commit up. This happens on a pull request the Andorra Code bot opened, which Codex does
not review by itself. The agent then calls `pull_request` with `action: "request_review"`. That
action asks the reviewer the way it takes requests (for Codex, one `@codex review` comment) through
`gh` as your own GitHub account whatever **Agent replies** is set to: reviewers ignore a request
from a bot, and Codex answers one with a notice to connect a Codex account. It reads the pull
request first and sends nothing when the reviewer already shows something for that commit or a
person already asked. It reads again after you approve the request, so one that someone made
meanwhile is not doubled. A request or a reaction counts for a commit only when it came after that
commit was pushed.

On your own computer, and on a linked machine, this needs `gh` signed in as you. On your Cloud
machine the engine does not go through `gh` (the `gh` there is for a task's own commands): a wait
there reads the reviewer with the access the App gives that machine for the
repository, and `request_review` asks only when that access is yours (see
[Who a Cloud task is on GitHub](#who-a-cloud-task-is-on-github)). While GitHub sees the machine as
the bot, nothing is asked, because reviewers do not answer a bot, and you ask the reviewer yourself
on the pull request. You are not asked to approve anything then: the agent is told that GitHub sees
the machine as the Andorra Code bot and that nothing was posted, and passes that on to you, with the
advice to reconnect GitHub under **Settings → GitHub** when reconnecting is what would change it. The
engine checks again after you approve a request, and where it has to ask GitHub which account it
posts as, it posts nothing when the answer is a bot account.

### Choosing the code reviewer

**Settings → GitHub → Code reviewer** names the AI code reviewer your repositories use. It is shown
whether or not the App is connected, because it works through `gh`. The choice is kept on this
computer, in `config.json` as `github.codeReviewer`, and Codex is the default. Setting the reviewer
up on your repositories is done on GitHub, not here.

| Choice | `github.codeReviewer` | How the agent asks it | What counts as its sign-off |
| --- | --- | --- | --- |
| Codex | `codex` | comments `@codex review` | its 👍 on the pull request after the commit was pushed, or a review of that commit with no findings |
| CodeRabbit | `coderabbit` | comments `@coderabbitai review` | an approving review of the commit |
| Greptile | `greptile` | comments `@greptileai review` | an approving review of the commit |
| GitHub Copilot | `copilot` | asks GitHub for a Copilot review (no comment) | an approving review of the commit |
| Cursor Bugbot | `cursor` | comments `cursor review` | an approving review of the commit |
| Claude | `claude` | comments `@claude review` | an approving review of the commit |
| Gemini Code Assist | `gemini` | comments `/gemini review` | an approving review of the commit |
| Qodo | `qodo` | comments `/agentic_review` | an approving review of the commit |
| Sourcery | `sourcery` | comments `@sourcery-ai review` | an approving review of the commit |
| Other (specify) | `other`, with the account in `github.codeReviewerHandle` | comments `@<account> review` | an approving review of the commit by that account |
| None | `none` | never asks | Codex's, as above, if it happens to review |

Whatever the choice, new review comments from any of these reviewers still reach the agent. The
choice decides whose silence is reported, who is asked, and whose approval ends the wait. Most of
these reviewers comment without ever approving; the agent then works from their comments, and the
wait does not end as approved. With **None** the agent asks nobody and a commit no reviewer picked
up is not reported.

**Other (specify)** is for a reviewer the list does not have. Picking it opens an `@` field under the
dropdown: enter the reviewer's GitHub account (a username or an App's name; `@` and `[bot]` are
dropped) and press **Save**. The agent then asks it with an `@<account> review` comment, and reads
that account's reactions, reviews and comments, and its `<account>[bot]` ones. A reviewer whose bot
posts under a different name from the one you mention is asked, but its reviews are not read. The
account is kept when you pick another reviewer, so picking Other again offers it.

How each reviewer is asked comes from that reviewer's own documentation. Only Codex was run against;
the others are untested against the live service, and the sources are listed in
`tests/code-reviewer-preference-test-plan.md`.

Your Cloud machine is sent this computer's choice when it connects and whenever you change it, so a
wait there follows the same reviewer.

## Mentioning @andorra-code on a pull request

On a pull request one of your tasks is tracking, you can ask that task's agent for something from
GitHub: mention **@andorra-code** in a comment. It can be a comment in the pull request's conversation,
a comment on a line of code, or the text of a review you submit.

1. Within about 30 seconds your task wakes in Andorra Code. The transcript shows the turn as
   **Mentioned on GitHub**.
2. Once the task is awake, the bot reacts to your comment with 👀, so you know it was heard. It never
   reacts to a mention that woke nothing.
3. The agent reads your comment with `gh` and does what it asks, as it would a message you typed in the
   task. It answers on the pull request as andorra-code[bot], or as you if you chose "As me".

This needs no new permission: the App keeps Issues: read, and the 👀 is made with Pull requests: write,
which it already has.

**Only the task's owner can trigger it.** The comment must be yours: written by the GitHub account
connected to the Andorra account whose task tracks the pull request. Before it acts, Andorra Code
checks with `gh` on the computer that has the task that this account is signed in to `gh` there (or is
the account `GH_TOKEN` gives `gh`), that it may push to the repository (write, maintain or admin, or a custom role with write), that it wrote
the comment, and that nobody else edited the comment last. The agent is told to stop and ask you if,
when it reads the comment, someone else wrote or last edited it. A mention by a teammate, by someone
with read access only, by a GitHub account that is not connected, or by a bot does nothing, and gets no
reaction.

A few more things to know:

- Each comment wakes the task once. Editing a comment does not wake it again, and a deleted comment
  does nothing. A comment written more than an hour before Andorra Code hears of it does nothing.
- Replies and comments the agent posts with its pull_request tool never wake its task, even when they
  post as you through `gh` and name the bot. The agent is also told not to write the bot's name in what
  it posts.
- A mention inside a code block, in inline code, or on a quoted line (starting with `>`) does not count.
- At most 30 mentions an hour wake tasks on one pull request, and at most 10 of them from one person.
- If two of your tasks on one computer track the same pull request, the one that attached it last is
  woken. Tasks on two computers are each woken by their own computer.
- A merged or closed pull request is no longer watched, so a mention on it does nothing.
- Andorra Code must be running on the computer that has the task. If it is not, the mention is
  collected the next time it runs, and acted on if that is within an hour of the comment.
- If `gh` or Andorra's service fails for a moment, Andorra Code tries again a few times over the next
  few minutes, while the comment is less than an hour old. If the reaction still cannot be made, the
  task stays awake.
- Andorra's service never stores or logs the comment's text. GitHub's message about the comment reaches
  the service, which looks for the mention in memory and keeps none of the text; your computer is told
  only which comment it was. The agent reads the comment itself, from GitHub, on your computer.
- Once you are connected, **Settings → GitHub** says this in one line: "Mention @andorra-code in a
  comment on your task's pull request, and its agent acts on what you ask."

To stop mentions from waking tasks on one computer, set `"github": { "app": { "triggers": false } }` in
that computer's `config.json`. The line in **Settings → GitHub** then goes away, and nothing else changes.

## Repositories on Cloud

[Cloud](https://andorracode.com/docs) starts with an empty `work` folder. With the App connected, the **Project**
menu of a new task on Cloud has a **GitHub** group listing every repository the App is installed on that
your GitHub account can reach: all of them for an installation on your own account, and for an
organization the public ones and the private ones you have a role on. A private repository is marked
**Private**, and one your account cannot push to says `Read only: your GitHub account cannot push
here`.

1. Open the picker in the sidebar and choose **Cloud**, then open the **Project** menu of a new task.
2. Choose a repository under **GitHub**. The menu's button says `Cloning <owner>/<repository>…` while
   Cloud clones it into `work/<owner>/<repository>`. If Cloud is not running, the button names the
   repository instead and nothing is cloned yet: Cloud starts when you send the task, and clones the
   repository as soon as it is up.
3. When it is done the repository is the task's project, a note says `<owner>/<repository> is ready on
   Cloud.`, and it is listed with Cloud's other projects from then on.

Choosing a repository that is already cloned opens that clone as it is, with whatever was changed in it.
Cloud clones one repository at a time. **Add repositories on GitHub…** at the end of the list, and
**Connect GitHub…** when no GitHub account is connected, open **Settings → GitHub**.

If the list is not what you expect:

- A repository is missing: the App is not installed on it, or your GitHub account cannot read it. Add it
  to the installation with **Manage on GitHub** in **Settings → GitHub**. The list is read again when you
  open the menu, at most every 30 seconds.
- `More repositories are still being checked`: an organization with many private repositories is
  checked a part at a time. Open the menu again in a moment.
- The clone fails with `The Andorra Code GitHub App cannot reach <owner>/<repository> for your GitHub
  account.`: the repository left the installation, or your access to it ended.
- The clone fails with `The Andorra Code GitHub App is waiting for an owner of <owner>/<repository> to
  approve its access to repository contents.`: see [Approving new permissions](#approving-new-permissions).
- `A folder named <owner>/<repository> is already on this machine and is not a clone of that
  repository.`: something else is at that path in Cloud's `work` folder. Move it, or add that folder as
  a project from the sidebar.

**How Git on Cloud signs in.** Cloud holds no GitHub password, key or stored token. Each time Git there
needs GitHub (a clone, a fetch, a push), it asks Andorra's service, which checks again that your GitHub
account can reach that repository and that the App is installed on it, and answers with a token that
works for that one repository, for a limited time (at most eight hours, and one hour when it is the
App's): able to push if your account can push there, and read-only otherwise. The token is handed to Git
and is not written to Cloud's disk, to the clone's configuration or to a log. Commits made in the clone
are authored as your GitHub login with GitHub's no-reply address for your account.

### Who a Cloud task is on GitHub

You. A push, a pull request, a comment or a review made from your Cloud machine appears on GitHub as
made by your own account, within the repositories the App is installed on and the permissions in the
table above. Andorra's service makes the machine's token from the authorization GitHub issued when you
connected; the machine never holds that authorization itself, only a token for the one repository.

If you connected before Andorra kept that authorization, **Settings → GitHub** says `Cloud tasks post
as andorra-code[bot]` under your connection, with a **Reconnect** button. Choose it: GitHub opens in
your browser, usually for a moment only, since you have already authorized Andorra Code, and the line
changes to `Cloud tasks act as @<your login>`. Until then pull requests and comments from your Cloud
tasks are authored by the bot. Git on the machine prints a line whenever the access it is given is the
bot's (`andorra: GitHub sees this machine as the Andorra Code bot, not as you.`), and adds the advice to
reconnect when reconnecting is what would change it. The one thing a Cloud task does not do as the
bot is ask a code reviewer for a review, which no reviewer answers from a bot: the agent tells you to
ask yourself instead (see [Monitoring a pull request from a task](#monitoring-a-pull-request-from-a-task)).
Nothing else changes when you reconnect: your installations, watched pull requests and settings stay
as they are.

**Agent replies on pull requests** is a separate choice. It covers the replies the agent posts from
your own computer; a Cloud task's pull requests and comments follow the paragraph above.

Andorra falls back to the App's own token, and the bot as author, whenever yours cannot be used at
that moment (GitHub or Andorra's service having trouble), so Git on Cloud keeps working. If you revoke
Andorra Code on github.com, the stored authorization stops working and is deleted.

**What a task on Cloud can do on GitHub.** The same token works with GitHub's API, so a task can open a
pull request for the branch it pushed, read review comments, issues and check results, and answer
them. It carries the permissions in [the table above](#what-it-can-access-and-why) that the App was
granted: with write where your account can push, and every one of them read-only where it cannot. A
pull request or comment made this way appears as made by the Andorra Code App. The token never carries
repository settings, secrets, security alerts or anything of an organization's, even if a later
version of the App is granted them, because a collaborator on a repository does not have those either.
If the App is later granted Actions, Deployments, Discussions or Workflows, a task on Cloud gets those
too, on the same terms.

This is for Cloud only. A computer of your own that you linked keeps using the Git credentials it
already has, and Andorra's service refuses to give it a token.

## Disconnecting and uninstalling

**Disconnect** in **Settings → GitHub** removes the link between your Andorra and GitHub accounts, the
list of pull requests your computers watch, and the GitHub authorization Andorra kept for your Cloud
machine. Cloud can then no longer clone, pull or push: its clones
stay on its disk, and Git there is refused until you connect again. Your computer goes back to checking pull requests
through `gh` every minute, and the agent replies as you. The App stays installed, and other people who
connected keep their updates.

GitHub still lists Andorra Code under **Settings → Applications → Authorized GitHub Apps** on
github.com until you revoke it there. Revoking it there also disconnects you.

To uninstall the App, open the installation with **Manage on GitHub** (or your account's or
organization's **Settings → GitHub Apps** on github.com) and choose **Uninstall**. Andorra's service
deletes what it knew about the installation and stops the updates for its repositories, which go back
to `gh` for everyone.

To stop using the App on one computer without disconnecting, set `"github": { "app": { "enabled":
false } }` in that computer's `config.json`, or `ANDORRA_GITHUB_APP=off` in the engine's environment.
That computer then checks every pull request through `gh` once a minute.

## Without the App

Nothing changes when you do not use the App, or when it cannot help:

- the repository does not have the App installed;
- you have not connected GitHub, or you are signed out of Andorra;
- the App is not open to your account yet;
- Andorra's service cannot be reached, or has the App switched off.

In each case Andorra Code reads every watched pull request about once a minute and the agent
replies as you, both through `gh`. When the service comes back, your computer
switches back to instant updates on its own.
