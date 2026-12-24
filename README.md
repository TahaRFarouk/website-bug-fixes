# Website bug fixes

One small-business page with 9 common bugs, and the same page with all of them fixed.

**[See it live](https://taharfarouk.github.io/website-bug-fixes/)**

![Broken and fixed pages side by side](docs/preview.png)

The bike repair shop and its reviews are invented. I put the bugs in on purpose to show how I find and fix them.

| # | What the visitor sees | Cause | Fix |
|---|---|---|---|
| 1 | The page is too wide on phones | Fixed width and no viewport tag | Flexible width and a viewport tag |
| 2 | The menu button does nothing | Different class names in CSS and JavaScript | One class name |
| 3 | The menu opens behind the page | Wrong `z-index` | Header on a higher layer |
| 4 | 15 + 20 gives 1520 | Text joined instead of numbers added | `Number()` |
| 5 | An empty review after the last one | Counter passes the end of the list | `%` returns to the start |
| 6 | Service boxes break the layout | `float` | CSS grid |
| 7 | Text is hard to read | Pale yellow on yellow | Dark text |
| 8 | Buttons are hard to tap | Too small | At least 44 pixels high |
| 9 | Sending the form deletes the message | The page reloads | `preventDefault()` and required fields |

## Files

- `before/` is the broken page
- `after/` is the fixed page, with a comment beside the fixes
- `index.html` shows both

No installation is needed. Open `index.html` in a browser.

Built with help from an AI assistant.
