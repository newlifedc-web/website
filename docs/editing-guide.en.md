# How to edit the website: Markdown and GitHub

[Русская версия](editing-guide.ru.md)

For people who change texts and events on the church website. You need a browser, not programming skills.

## The short version

1. Every text on the site is a separate file on GitHub.
2. You open the file, click the pencil, change the text and save.
3. GitHub checks the file and updates the site by itself. This usually takes 2–3 minutes.
4. If the file has a mistake, the site does not break: the previous version stays online.

## What you need

- **Your own GitHub account** with two-factor sign-in and access to the repository. The owner of the church account gives access. Do not use someone else's password.
- **The pastor's approval** of the content.
- **All three languages:** the Russian, English and Ukrainian texts are separate files with the same name.

The repository is public: anyone can see what you save, and it stays in the history. Do not write home addresses, personal phone numbers or emails.

## Where each text is

All texts are in the folder [src/content](https://github.com/newlifedc-web/website/tree/main/src/content). For Russian, open `ru` instead of `en`; for Ukrainian, `uk`.

| On the site | File or folder |
| --- | --- |
| Events | [events/en](https://github.com/newlifedc-web/website/tree/main/src/content/events/en) |
| Ministries | [ministries/en](https://github.com/newlifedc-web/website/tree/main/src/content/ministries/en) |
| Articles about Christianity | [articles/en](https://github.com/newlifedc-web/website/tree/main/src/content/articles/en) |
| About us | [about/en](https://github.com/newlifedc-web/website/tree/main/src/content/about/en) |
| Privacy policy, children's photos | [policies/en](https://github.com/newlifedc-web/website/tree/main/src/content/policies/en) |
| Home page: Sunday schedule, values | [home/en.yml](https://github.com/newlifedc-web/website/blob/main/src/content/home/en.yml) |
| "I'm new here": weekly schedule, questions | [welcome/en.yml](https://github.com/newlifedc-web/website/blob/main/src/content/welcome/en.yml) |
| Captions of the camp photos | [galleries/camp-pearl-2025.yml](https://github.com/newlifedc-web/website/blob/main/src/content/galleries/camp-pearl-2025.yml) |

The menu, buttons, and the phone and address at the bottom of the page are in the code. Ask the tech team to change them.

## What a file looks like

```markdown
---
title: Church picnic
date: 2027-05-15
time: "12:00"
---

We invite you to our **church picnic**!
```

- **Between the `---` lines** is the data: title, date, time. Do not change or translate the words to the left of the colon.
- **Below the second line** is ordinary text. This is Markdown.

### Markdown in two minutes

| What you want | How to write it |
| --- | --- |
| New paragraph | an empty line between paragraphs |
| **Bold** | `**bold**` |
| List | each line starts with `-` and a space, with an empty line before the list |
| Heading | `## Heading` |
| Link | `[link text](https://example.org)` |
| Quote | the line starts with `>` |

## Correct a text

1. Open the file, for example [Fortress](https://github.com/newlifedc-web/website/blob/main/src/content/ministries/en/fortress.md).
2. Click the **pencil** at the top right of the text (Edit this file).
3. Change the text below the second `---` line.
4. Click the green **Commit changes…** button.
5. In **Commit message**, say briefly what you changed, for example "Fortress: new time".
6. Keep **Commit directly to the main branch** and click **Commit changes**.
7. Do the same in the Russian file.
8. Check the result as described in "Check that the site is updated".

## Add an event

1. Open [a new file in events/en](https://github.com/newlifedc-web/website/new/main/src/content/events/en).
2. In the name field write, for example, `church-picnic.md`. Use only lowercase Latin letters, digits and hyphens. The name becomes the page address.
3. Paste this sample and replace the details:

```markdown
---
title: Church picnic
date: 2027-05-15
time: "12:00"
place: New Life Church, 46611 Jefferson Drive, Sterling, VA 20165
summary: lunch, games and fellowship for the whole family
---

We invite you to our **church picnic**!

- Bring folding chairs
- Children come with their parents
```

4. Save: **Commit changes…**, then **Commit changes** again.
5. Create the Russian file **with the same name** in [events/ru](https://github.com/newlifedc-web/website/new/main/src/content/events/ru). If there is no translation, skip this step: the Russian page will show the English text with a notice.

The event appears on the home page and gets its own page by itself.

| Field | Needed? | How to write it |
| --- | --- | --- |
| `title` | required | name of the event |
| `date` | required | year-month-day: `2027-05-15` |
| `endDate` | for events of several days | the last day, same format |
| `time` | optional | 24-hour time in quotes: `"18:00"` |
| `place` | optional | place |
| `summary` | optional | one line for the home page |
| `hidden` | optional | `true` takes the event off the home page |

## Take off a past event

Events do not disappear by themselves. A person takes them off.

1. Open the event file and click the pencil.
2. After the `date:` line add this line:

```markdown
hidden: true
```

3. Save, and do the same in the files of the other two languages.

The event leaves the home page, but its own page stays, so old links from Telegram still work. To bring the event back, delete this line.

- `hidden: true`: hidden, the event is not on the home page.
- `hidden: false` or no such line: the event is visible.

You usually do not need to delete the file. If you do: open the file, **⋯ → Delete file**, in all three languages. Do not delete the camp page without the tech team: other pages link to it.

## Add or replace an event photo

**Before you upload:**

- Are there people in the photo? You need their consent. Children? Their parents' consent.
- Make the photo 1600 pixels wide, for example at [squoosh.app](https://squoosh.app/). Do not upload photos straight from a phone: they are large and may contain the place where they were taken.
- File name: lowercase Latin letters and hyphens, for example `church-picnic.jpg`.

**Upload:**

1. Open [the upload page for event photos](https://github.com/newlifedc-web/website/upload/main/src/assets/events), drag the photo there and click **Commit changes**.
2. Then open the event file and add two lines before the second `---` line:

```markdown
image: "../../../assets/events/church-picnic.jpg"
imageAlt: Families at picnic tables under the trees
```

`imageAlt` describes the photo for people who cannot see it. The check fails without it. Upload the photo first, then change the text.

## Change the schedule

The schedule is in `.yml` files. The time of the Sunday service is in two places. Change both, in all three languages: `home` and `welcome`.

```yaml
      - time: '13:15'
        what: Lunch together
```

Change only the words and digits. Keep the indents, hyphens and quotes: in these files the check notices even one extra space.

## Check that the site is updated

1. Open [Actions](https://github.com/newlifedc-web/website/actions). The top row is your change.
2. Yellow: the check is running. Green: the site is updated. Red: the file has a mistake.
3. Open the page on the site and press Ctrl + F5 (on a Mac: Cmd + Shift + R).

## If you see a red cross

The site works and shows the previous version. Click the red row, then **check**, and find the red step. The error text names the file.

| In the error text | What to fix |
| --- | --- |
| `date: Required` | the date or the second `---` line is missing |
| `Expected type "date"` | write the date like this: `2027-05-15` |
| `imageAlt` | add a description of the photo |
| `ImageNotFound` | the photo's name differs from the uploaded file; check capital letters too |
| `MD009` | extra space at the end of a line |
| `MD012` | two empty lines in a row, keep one |
| `MD032` | no empty line before or after a list |
| `MD047` | press Enter once at the end of the file |
| `Code style issues` | quotes or spaces changed in a `.yml` file |

If a title contains a colon, put the title in quotes: `title: "Picnic: for everyone"`.

Still stuck? Send the tech team the link to the red row.

## Bring back an earlier text

1. Open the file and click **History** at the top right.
2. Choose the version before the mistake, open it and copy the text.
3. Paste it into the file with the pencil and save.

## What changes after the launch

Now a change goes straight to the draft site. After the launch, choose **Create a new branch … and start a pull request** when you save. A second person checks the change, and only then does it appear on the site.

## Before you save, check

- [ ] The pastor agrees with the content.
- [ ] All three languages are updated.
- [ ] The date, time and place are right.
- [ ] No personal addresses or phone numbers.
- [ ] There is consent for the photos.
