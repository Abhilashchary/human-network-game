# Deployment and recovery

[Project overview](../README.md) · [Development and testing](DEVELOPMENT.md)

## Published copies

| Destination | Source | Update method |
| --- | --- | --- |
| [GitHub Pages](https://abhilashchary.github.io/human-network-game/) | [`gh-pages/index.html`](https://github.com/Abhilashchary/human-network-game/blob/gh-pages/index.html) | Publish the tested build to the root of `gh-pages`. |
| [ChatGPT Sites](https://human-network-table.humaneseed8.chatgpt.site/) | A separately managed project | Update and publish the existing site from its owner account. |
| [Offline file](../dist/index.html) | `main` → `dist/index.html` | Download the raw file again to get a newer build. |

All three copies can run the same self-contained HTML. An update to one copy does not rewrite the others. Game saves stay with the browser and origin that created them. Changing hosts does not migrate a group’s history.

### Availability

Treat the hosted URLs as replaceable. OpenAI hosts a published site and may remove it under the [ChatGPT Sites Terms](https://openai.com/policies/chatgpt-sites-terms/). For GitHub Pages, keep the repository and Pages deployment active and keep the account eligible for [Pages hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). A repository or account rename can change the address. Neither service makes the offline build depend on a running server.

For a long-term backup, keep a local copy of `dist/index.html` and a clone of the source. The offline game needs a browser that supports the JavaScript and storage features used by the app. Browser storage can be cleared independently of the HTML.

## Release to GitHub Pages

The repository publishes from the root of `gh-pages`. That branch contains the finished `index.html` and an empty `.nojekyll` file. The editable game and documentation live on `main`. A documentation-only update to `main` needs no Pages release.

### Prepare the source

Use an up-to-date checkout and a Git identity with write access to `origin`. Build the project, inspect the changes and run both suites.

```sh
node build.mjs
node tests/engine.mjs
node tests/screens.mjs
git status --short
```

Commit the intended source changes and `dist/index.html` together. Push or merge them into `main`. Check that your local checkout matches the new `origin/main` before publishing.

### Publish the tested file

```sh
node scripts/publish-pages.mjs --publish
```

The [release script](../scripts/publish-pages.mjs) tests the build and compares it with the committed HTML. It fetches the current branches and checks that the checkout matches `origin/main`. If the game file has changed, it copies only that file into a temporary Git worktree, makes a commit and pushes it to `gh-pages`. The command preserves other files on that branch and does not force-push. An identical file skips the push.

Running `node scripts/publish-pages.mjs` without the flag rebuilds and tests locally without fetching or pushing. Review any reported difference before releasing.

### Verify the result

1. Open [Actions](https://github.com/Abhilashchary/human-network-game/actions) and check that **pages build and deployment** succeeded for the new `gh-pages` commit.
2. Open the [public page](https://abhilashchary.github.io/human-network-game/) in a fresh browser session. Confirm **Surprise us** opens setup, then start a round and check a handover.
3. Compare the two Git object IDs below. They should match for a release synced with `main`.

```sh
git fetch origin
git rev-parse origin/main:dist/index.html
git rev-parse origin/gh-pages:index.html
```

If the site goes offline, check [Settings → Pages](https://github.com/Abhilashchary/human-network-game/settings/pages). The publishing source should be **Deploy from a branch**, branch **gh-pages**, folder **/(root)**. See [GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). A successful branch push can precede completion of the hosting job.

If a push is rejected because another update arrived, fetch the latest refs and review the new changes before rerunning. If a release is already live but a browser shows an older version, try a hard refresh before changing any settings.

## Update the ChatGPT Sites copy

The owner can open the existing Human Network project, supply the tested `dist/index.html` or updated source and request publication to the existing public site. Keep its URL and public access setting. Verify the link in a signed-out browser. No ChatGPT hosting credentials are stored in the GitHub project. See [OpenAI’s Sites guide](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites).

## Roll back a release

Use a new commit to restore a known working version. Review the [Pages history](https://github.com/Abhilashchary/human-network-game/commits/gh-pages/) first. In a clean clone, replace `GOOD_COMMIT` with the chosen Pages commit hash.

```sh
git fetch origin
git worktree add --detach ../human-network-rollback origin/gh-pages
git -C ../human-network-rollback restore --source=GOOD_COMMIT -- index.html
git -C ../human-network-rollback diff --stat
```

Open the restored HTML and test it before continuing.

```sh
git -C ../human-network-rollback add index.html
git -C ../human-network-rollback commit -m "Restore the last working game build"
git -C ../human-network-rollback push origin HEAD:gh-pages
git worktree remove ../human-network-rollback
```

A Pages rollback leaves `main` and the ChatGPT Sites copy unchanged. Fix or revert the corresponding source change on `main` before publishing again. If the second site was affected, republish the known working HTML there too.

## Move to another host

Upload the contents of `dist/` to the web root of any static HTTPS host. For a host that builds from Git, set the source branch to `main`, the build command to `node build.mjs` and the publish directory to `dist`. The index contains inline JavaScript, CSS and embedded fonts. Ensure the host permits those assets. No application server, database, secrets or rewrite rules are required.

After a move, test the new address and update the README links. Keep an offline copy before retiring an old host.
