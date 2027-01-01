# Options

All options are in one setting. Every option can be left out.

```python
DRF_OAT = {
    "SITE_NAME": "Bookshop",
    "LOGO": "bookshop/logo.svg",
    "HOME_URL": "/",
    "COLOR_SCHEME": "auto",
    "STYLESHEETS": ["bookshop/api.css"],
}
```

| Option | Default | |
|---|---|---|
| `SITE_NAME` | none | The name in the bar and on the sign-in page. Without it they say "Django REST framework" |
| `LOGO` | none | A picture in place of the name: its name among the static files, or an address. The name becomes its text for screen readers |
| `HOME_URL` | `"/"` | Where your name and logo lead to |
| `COLOR_SCHEME` | `"auto"` | `"light"` or `"dark"` for one look. `"auto"` follows the system of the visitor |
| `STYLESHEETS` | none | A list of your own stylesheets, loaded after that of the theme |

`manage.py check` finds unknown options and wrong values.

## Colours

Oat takes its colours from [a few variables](https://oat.ink/customizing/). Set them in a stylesheet of your own:

```css
/* bookshop/static/bookshop/api.css */
:root {
    --primary: light-dark(#0f766e, #5eead4);
    --primary-foreground: light-dark(#fff, #000);
    --radius-medium: 0;
}
```

`light-dark()` has the value for light first. It works with every `COLOR_SCHEME`.

