# SJSU BMES Website

Website for the **Biomedical Engineering Society (BMES) chapter at San José State University**. It tells students how to join the club, lists events and committees, introduces the officer team, and hosts resources such as resume guides and the clubroom contract.

Repository: https://github.com/sjsubmes/sjsubmeswebsite

---

## What's on the site

| Section | Pages |
| --- | --- |
| Home | Landing page |
| Membership | How to join (national BMES membership, application form, clubroom door code) |
| Events | Bay Area Biomedical Device Conference, Newsletter, Past Event Gallery |
| Committees | Alumni Mentorship Program, Classic Mentorship Program, Outreach |
| The Team | 2026-2027 Executive Board, officers and faculty advisor |
| Resources | Clubroom, Resume Guides, LinkedIn Guides, Requesting Stole, Chapter Development Reports |
| Officer Positions | Roles and Responsibilities |

Social links (LinkedIn, Email, Instagram, Discord, Facebook) and the mailing list form appear in the header and footer.

## Built with

- [TanStack Start](https://tanstack.com/start) and React 19 (TypeScript)
- Tailwind CSS 4 and Radix UI components
- Vite for the dev server and builds
- Bun (or npm) as the package manager
- Originally created with [Lovable](https://lovable.dev)

All photos, PDFs and fonts are stored in this repo (`public/media/` and `public/fonts/`), so the site doesn't depend on Squarespace or Lovable for files. The only outside links are Google Drive/Docs, social media and the embedded Google Calendar.

## Where things live

```
public/media/            Photos and PDFs
public/media/team/       Officer headshots (name-with-dashes.jpg)
src/content/pages/       One Markdown file per page (membership.md, outreach.md, ...)
src/lib/site.ts          Navigation menu, logo, social links, page titles
src/lib/team.ts          Officer names, roles, emails, LinkedIn links, photos
src/routes/              Page templates ($slug.tsx renders every Markdown page)
src/components/site/     Header, Footer, TeamPage
src/styles.css           Site-wide styling
```

---

## One-time setup on your computer

1. Install [Node.js 20+](https://nodejs.org) and [Git](https://git-scm.com).
2. Install [Bun](https://bun.sh) (optional, you can use `npm` instead):
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```
3. Download the project (skip this if you already have the folder):
   ```bash
   cd ~/Desktop
   git clone https://github.com/sjsubmes/sjsubmeswebsite.git sjsubmes-site
   ```
4. Open the folder and install dependencies:
   ```bash
   cd ~/Desktop/sjsubmes-site
   bun install        # or: npm install
   ```
5. Make sure you can push. Your GitHub account needs write access to the repo (Settings → Collaborators). When Git asks for a password, paste a **Personal Access Token** with the `repo` scope (GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)). Your regular password will not work.

---

## How to make a change (step by step)

### 1. Open Terminal in the project folder

```bash
cd ~/Desktop/sjsubmes-site
pwd          # should end in /sjsubmes-site
```

Always run Git commands from inside this folder. Running them from your home folder will try to add your whole computer.

### 2. Get the latest version

```bash
git pull
```

Do this every time before you start, so you don't overwrite someone else's changes.

### 3. Start the site locally

```bash
bun run dev        # or: npm run dev
```

Open http://localhost:8080 in your browser (or whatever address Terminal prints). The page updates automatically each time you save a file. Press `Ctrl+C` in Terminal to stop it.

### 4. Edit what you need

Open the folder in any editor (for example VS Code: `code .`) and change the files below.

**Edit the text on a page**
Open `src/content/pages/<page-name>.md`, for example `membership.md`. These are plain Markdown files:

- `# Heading`, `## Smaller heading`
- `**bold**`, `_italic_`
- `[link text](https://example.com)`
- `![description](/media/your-image.jpg)` for images

**Update the officer team (each new year)**
1. Add each new headshot to `public/media/team/` as `first-last.jpg` (lowercase, dashes between words).
2. Edit `src/lib/team.ts`: change names, roles, emails and LinkedIn links.
3. Update the heading in `src/content/pages/the-team.md` (for example "2027-2028 Executive Board and Officers").

**Add or rename a menu item**
Edit the `NAV` list in `src/lib/site.ts`.

**Add a brand-new page**
1. Create `src/content/pages/my-new-page.md` with your content. The file name becomes the URL (`/my-new-page`).
2. Add it to `NAV` in `src/lib/site.ts`, and add its title and banner there if other pages have them.

**Add images or PDFs**
Put the file in `public/media/` and refer to it as `/media/filename.jpg` (or `.pdf`). Keep images reasonably small (under 1 MB) so the site loads fast.

### 5. Check your work

Look at the change at http://localhost:8080. Before pushing, you can also run:

```bash
bun run build      # confirms the site still builds
bun run test       # runs the automated tests
```

### 6. Save and push to GitHub

```bash
git status                                  # see what you changed
git add .                                   # stage everything
git commit -m "Describe what you changed"   # save a snapshot
git push                                    # send it to GitHub
```

Write a short, clear message, such as `Update 2027 officers` or `Fix membership form link`.

### 7. Confirm it worked

Open https://github.com/sjsubmes/sjsubmeswebsite and check that your commit shows up. If the site is hosted from this repo, the live site will update after it redeploys.

---

## Alternative: make changes with Claude

If you'd rather not edit files by hand, you can ask [Claude](https://claude.ai) to make the edits, then push them yourself with the same Git steps above.

**Option A: Chat with Claude (claude.ai)**

1. Start a new chat and tell Claude what you want, for example: "Update the officers in `src/lib/team.ts` for 2027-2028" or "Change the membership page to say dues are $35".
2. Give Claude the files it needs. Attach only the files you want changed (for example `src/content/pages/membership.md`), or share the repo link: https://github.com/sjsubmes/sjsubmeswebsite. Don't upload the whole project folder as a zip, because the photos make it very large (over 100 MB) and it may fail to upload.
3. Download the edited file Claude gives you.
4. Put it in the same place in your `sjsubmes-site` folder, replacing the old file.
5. Check it locally with `bun run dev`, then run `git add .`, `git commit -m "..."` and `git push` (see "How to make a change", steps 6 and 7).

**Option B: Claude Code (works directly in your folder)**

[Claude Code](https://claude.com/claude-code) runs in Terminal and edits the files in your project for you.

1. In Terminal: `cd ~/Desktop/sjsubmes-site`
2. Start it with `claude` and describe the change in plain English.
3. Review what it changed with `git status` and `git diff`, and look at the site in your browser.
4. Push with `git add .`, `git commit -m "..."` and `git push`.

**Tips when using Claude**

- Always run `git pull` first so Claude is working from the latest version.
- Tell Claude not to rewrite Git history or force push (this repo is connected to Lovable).
- Always look over the result before you push. Check names, emails and links, since Claude can make mistakes.
- Never paste your Personal Access Token or passwords into a chat.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Authentication failed` or `Invalid username or token` | You typed your account password. Use a Personal Access Token instead. |
| `403 Permission denied` | Your account isn't a collaborator on the repo, or the invite wasn't accepted (https://github.com/sjsubmes/sjsubmeswebsite/invitations). |
| Push works for the wrong account | Remove the saved login: `git credential-osxkeychain erase` then type `host=github.com`, `protocol=https`, and press Enter twice. |
| `rejected ... fetch first` / `non-fast-forward` | Someone else pushed first. Run `git pull --rebase`, then `git push` again. |
| `not a git repository` | You're in the wrong folder. `cd ~/Desktop/sjsubmes-site` and try again. |
| Many `Operation not permitted` warnings | You ran `git init` or `git add .` outside the project folder. Run `rm -rf ~/.git` and `cd` into the project. |
| `command not found: bun` | Install Bun, or use `npm install` and `npm run dev` instead. |
| Page not found for a new page | Check the file name in `src/content/pages/` matches the link, and restart `bun run dev`. |
| Token expired | Generate a new token and paste it when Git asks for a password. |

## Good habits

- Run `git pull` before you start editing.
- Never force push (`git push --force`) or rewrite history. This repo is connected to Lovable, and rewriting history can erase the project history there.
- Don't commit passwords, tokens or private information.
- Don't edit files that say "automatically generated" (such as `src/routeTree.gen.ts`).
- Make small commits with clear messages.

## Other scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Starts the local development server |
| `bun run build` | Creates the production build |
| `bun run preview` | Previews the production build locally |
| `bun run lint` | Checks code for problems |
| `bun run format` | Auto-formats code with Prettier |
| `bun run test` | Runs the tests |

## Contact

SJSU BMES: sjsubmes@gmail.com · [Instagram](http://instagram.com/sjsu.bmes) · [LinkedIn](https://www.linkedin.com/in/sjsubmes) · [Discord](https://discord.gg/8tXsR5mAYZ)
