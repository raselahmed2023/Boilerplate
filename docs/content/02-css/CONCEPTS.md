# Pure CSS concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

CSS controls how a page looks and where things go. These concepts come from two pages of an online shop: a product grid (`index.html`) and a seller's dashboard (`dashboard.html`). Most code samples are from the `styles/` folder. Those marked `Extra example` are not in this project.

<!-- contents -->
**Beginner:** [Selectors](#selectors) · [Modern CSS Reset](#modern-css-reset) · [Box Model](#box-model) · [Specificity and Cascade](#specificity-and-cascade) · [Units](#units) · [Typography](#typography) · [Positioning](#positioning)

**Intermediate:** [CSS Variables](#css-variables) · [Flexbox](#flexbox) · [CSS Grid](#css-grid) · [Mobile-First Media Queries](#mobile-first-media-queries) · [Pseudo-classes and pseudo-elements](#pseudo-classes-and-pseudo-elements) · [Transitions and Animations](#transitions-and-animations) · [Dark Mode](#dark-mode)

**Advanced:** [Stacking Contexts](#stacking-contexts) · [Container Queries](#container-queries) · [Cascade Layers](#cascade-layers) · [The :has() Selector and Nesting](#the-has-selector-and-nesting) · [Subgrid](#subgrid)
<!-- /contents -->

## Selectors
<!-- id: selectors; level: beginner -->

A CSS rule has two parts: a **selector** that picks elements, and **declarations** that style them.

| Selector | What it picks |
|---|---|
| `h2` | Every `<h2>` element |
| `.card` | Every element with `class="card"` |
| `#main` | The element with `id="main"` |
| `.nav-list a` | Links anywhere inside `.nav-list` |
| `.panel > h2` | An `<h2>` directly inside `.panel` |
| `a[aria-current="page"]` | Links with that exact attribute |
| `h1, h2` | Both kinds of heading |

Classes are the best choice for most styling. You can reuse them, and they are easy to override later.

<!-- example -->
### Real-world example: marking the current page in the menu

The HTML already uses `aria-current="page"` to tell screen readers which page is open. The same attribute can drive the styling, so the two never disagree.

```css styles/components.css
.nav-list a[aria-current="page"] {
  color: var(--color-text);
  font-weight: 600;
}
```

<!-- mistake -->
### Common mistake: long selectors that copy the HTML

`main div ul li div h2` stops working as soon as someone removes or replaces one of these elements. Give the element a class, such as `.card__text`, and select that.

## Modern CSS Reset
<!-- id: modern-reset; level: beginner -->

Browsers add their own default styles, such as space around headings, and some of these are surprising. A reset is a small file, loaded first, that gives every browser the same simple starting point.

A modern reset is short. It fixes only the defaults that cause trouble, and keeps useful ones such as the outline around a focused button.

<!-- example -->
### Real-world example: product photos that never overflow

```css styles/reset.css
img,
svg,
video {
  display: block;
  max-width: 100%;
  height: auto;
}
```

- `max-width: 100%` stops a large photo from sticking out of its card.
- `height: auto` keeps the photo's proportions when it shrinks.
- `display: block` removes the small gap that appears below images by default.

<!-- mistake -->
### Common mistake: removing focus outlines

Some old resets include `outline: none`. People who use a keyboard then can't see which button is selected. If you don't like the default outline, replace it with your own using `:focus-visible`.

## Box Model
<!-- id: box-model; level: beginner -->

Every element is a rectangular box with four layers, from inside to outside:

1. **Content**: the text or image.
2. **Padding**: space inside the border. The background covers it.
3. **Border**: the line around the padding.
4. **Margin**: empty space outside the border, between this box and others.

By default, `width` sets only the content, so padding and borders make the box wider than you asked for. With `box-sizing: border-box`, `width` includes padding and border. The reset turns this on for everything.

<!-- example -->
### Real-world example: a dashboard panel

```css styles/components.css
.panel {
  padding: var(--space-3);
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
}
```

If this panel is 300px wide, its content gets 266px: 300 minus 16px of padding and a 1px border on each side. Without `border-box`, setting `width: 300px` would produce a 334px box.

<!-- mistake -->
### Common mistake: mixing up padding and margin

To move text away from the edge of its own box, use `padding`. To move one box away from another, use `margin`. Between items in Flexbox or Grid, `gap` is simpler than either.

## Specificity and Cascade
<!-- id: specificity-and-cascade; level: beginner -->

Two rules often style the same element. The **cascade** decides which one wins by asking these questions in order:

1. Is one marked `!important`? It wins.
2. Is one written in the element's own `style` attribute? It wins.
3. Is one in a later `@layer`? It wins. Rules outside every layer beat them all.
4. Which selector is more specific? An `id` beats any number of classes, and a class beats any number of element names.
5. Still equal? The rule written later wins.

Some properties, such as `color` and `font-family`, also **inherit**: children take the value from their parent unless they have their own. Others, such as `padding` and `border`, do not.

<!-- example -->
### Real-world example: layers that keep order

```css styles/main.css
@layer tokens, reset, base, layout, components, utilities;

@import url("tokens.css") layer(tokens);
@import url("reset.css") layer(reset);
@import url("base.css") layer(base);
```

The first line sets the order. A simple `.button` in `components` now beats anything in `base`, even a very specific selector. You no longer need to write longer and longer selectors to win. Rules outside every layer beat them all, so keep your own rules inside layers too.

<!-- mistake -->
### Common mistake: adding `!important` to win

The next person then needs another `!important` to change it, and soon nobody can tell what applies. First find out why your rule loses: the browser's developer tools show the losing rules crossed out. Keep `!important` for rare rules that must always win, such as turning off motion for people who ask for that.

## Units
<!-- id: units; level: beginner -->

| Unit | Measured from | Good for |
|---|---|---|
| `px` | A fixed size | Thin borders |
| `rem` | The page's base font size, usually 16px | Text and spacing |
| `em` | The element's own font size | Things that grow with their text |
| `%` | The parent's size | Fluid widths |
| `ch` | The width of the character `0` | Comfortable line length |
| `vw`, `vh` | 1% of the screen's width or height | Full-screen sections |
| `fr` | A share of the free space in a Grid | Grid columns |

With `rem`, your page respects people who choose larger text in their browser settings.

<!-- example -->
### Real-world example: a page container

```css styles/layout.css
.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}
```

`min()` uses the smaller value. On a phone, the container fills the screen except for 1rem on each side. On a large monitor, it stops growing at 72rem. `margin-inline: auto` puts it in the center.

<!-- mistake -->
### Common mistake: font sizes in `px`

`font-size: 16px` ignores the reader's own text size setting. Write `1rem` instead. It looks the same by default, but grows when the reader needs it to.

## Typography
<!-- id: typography; level: beginner -->

Text is most of what people read on a page, so a few settings matter a lot:

- `font-family` lists fonts in order. The browser uses the first one that has the letter it needs.
- `line-height` sets the space between lines. About `1.5` to `1.7` suits paragraphs, and headings need less.
- `max-width` in `ch` keeps lines short enough to read comfortably.
- `font-weight` sets how bold the text is.

Always end `font-family` with a general name such as `sans-serif`, so there is a fallback on every device.

<!-- example -->
### Real-world example: a title that fits every screen

```css styles/tokens.css
--font-body: system-ui, "Segoe UI", "Noto Sans Bengali", sans-serif;
--text-small: 0.875rem;
--text-large: 1.25rem;
--text-title: clamp(1.75rem, 1.4rem + 1.75vw, 2.75rem);
```

`clamp()` takes a minimum, a preferred size and a maximum. The title grows with the screen but never goes below 1.75rem or above 2.75rem. Because the middle value includes `rem`, it still responds when the reader zooms in.

<!-- mistake -->
### Common mistake: tight lines for Bangla text

Bangla letters have marks above and below the line. With a `line-height` such as `1.2`, these can touch the next line. Give Bangla paragraphs about `1.8`.

## Positioning
<!-- id: positioning; level: beginner -->

`position` changes how an element is placed:

- `static`: the default. The element stays in the normal flow.
- `relative`: it keeps its place, and becomes the reference point for `absolute` children.
- `absolute`: it leaves the flow and is placed from its nearest positioned parent.
- `fixed`: it is placed from the screen and stays there while scrolling.
- `sticky`: it scrolls normally until it reaches an edge, then stays there.

When elements overlap, `z-index` decides which is on top. A higher number is closer to the viewer.

<!-- example -->
### Real-world example: a "Sale" badge on a photo

The card has `position: relative`, so the badge measures its place from the card's corner:

```css styles/components.css
.card__badge {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
```

The shop's header uses `position: sticky` with `top: 0`, so the menu stays in reach while customers scroll through products.

<!-- mistake -->
### Common mistake: forgetting `position: relative` on the parent

Without it, the badge measures from a parent further up, or from the page itself. Every badge then ends up in the same corner of the page instead of on its own card.

## CSS Variables
<!-- id: css-variables; level: intermediate -->

CSS Variables, officially called custom properties, store a value under a name. You create one with two dashes, `--color-primary: #2f4288`, and use it with `var(--color-primary)`.

Variables defined on `:root` work on the whole page. Change one there and every button, link and badge that uses it changes too.

They inherit like `color` does, so you can also give one a different value for a single part of the page. A second value inside `var()` is the fallback: `var(--level, 0%)`.

<!-- example -->
### Real-world example: a stock bar controlled from HTML

Each product in the dashboard sets its own stock level:

```html dashboard.html
<div class="stock-bar" style="--level: 15%"></div>
```

One CSS rule then draws every bar at the right length:

```css styles/components.css
.stock-bar {
  height: 0.5rem;
  margin-block-start: var(--space-1);
  border-radius: var(--radius);
  background: linear-gradient(var(--color-sale) 0 0) no-repeat 0 / var(--level, 0%) 100%
    var(--color-surface);
}
```

<!-- mistake -->
### Common mistake: naming a variable after its color

If `--blue` later becomes green, the name is wrong everywhere. Name variables by their job, such as `--color-primary` or `--color-sale`.

## Flexbox
<!-- id: flexbox; level: intermediate -->

Flexbox arranges items in **one direction**: a row or a column. Put `display: flex` on the parent, and its direct children become flexible items.

- `flex-direction`: `row` (the default) or `column`.
- `justify-content`: spacing along that direction.
- `align-items`: alignment across it.
- `gap`: space between items.
- `flex-wrap: wrap`: lets items move to a new line when space runs out.
- `flex: 1` on a child: lets it grow to fill the free space.

It suits menus, toolbars and the inside of a card.

<!-- example -->
### Real-world example: the shop's header

The shop name sits on the left and the menu on the right. If a phone is too narrow for both, the menu moves to the next line.

```css styles/components.css
.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
  padding-block: var(--space-3);
}
```

Product cards use Flexbox too, with `flex-direction: column`. The button there has `margin-block-start: auto`, which takes up the free space above it, so buttons in a row of cards line up.

<!-- mistake -->
### Common mistake: mixing up the two directions

With `flex-direction: column`, `justify-content` works from top to bottom and `align-items` works from side to side. If alignment seems to do nothing, check the direction first.

## CSS Grid
<!-- id: css-grid; level: intermediate -->

Grid arranges items in **rows and columns** at the same time. The parent defines the columns, and the children fill them in order.

- `grid-template-columns: 2fr 1fr` makes two columns, the first twice as wide.
- `repeat(4, 1fr)` makes four equal columns.
- `minmax(15rem, 1fr)` sets the smallest and largest size of a column.
- `grid-column: span 2` makes one item two columns wide.
- `grid-template-areas` lets you draw the layout with names.

Use Flexbox for a single row or column of items, and Grid when rows and columns must line up.

<!-- example -->
### Real-world example: a product grid without breakpoints

```css styles/layout.css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
  gap: var(--space-4);
  padding: 0;
  list-style: none;
}
```

`auto-fill` creates as many columns as fit, each at least 15rem wide. A phone shows one column and a wide screen shows four. `min(100%, 15rem)` prevents overflow on screens narrower than 15rem.

<!-- mistake -->
### Common mistake: a wide table that stretches the grid

By default, a grid item won't shrink below the width of its content. A wide orders table can therefore push the whole page sideways on a phone. Give the grid item `min-width: 0` and let the table scroll inside its own box with `overflow-x: auto`.

## Mobile-First Media Queries
<!-- id: mobile-first-media-queries; level: intermediate -->

A media query applies styles only when a condition is true, such as a minimum screen width.

**Mobile-first** means writing the phone layout first, outside any query. You then add changes for larger screens with `min-width`. Phone layouts are usually simple, a single column, so you only add rules as space grows.

Choose a breakpoint where your content starts to look cramped or too stretched, not to match a certain phone model.

<!-- example -->
### Real-world example: the dashboard on a large screen

On a phone, the numbers, orders and stock appear one below another. From 64rem (1024px), orders and stock sit side by side:

```css styles/layout.css
@media (min-width: 64rem) {
  .dashboard {
    grid-template-columns: 2fr 1fr;
    grid-template-areas:
      "stats  stats"
      "orders stock";
    align-items: start;
  }
```

The names make the layout easy to see: the numbers fill the first row, and the orders get twice as much width as the stock list.

<!-- mistake -->
### Common mistake: hiding content on phones

`display: none` on a small screen often removes something the customer needs, such as the delivery cost. Rearrange content for phones instead of removing it.

## Pseudo-classes and pseudo-elements
<!-- id: pseudo-classes-and-elements; level: intermediate -->

A **pseudo-class** has one colon and selects an element in a certain state or position:

- `:hover`: the mouse is over it.
- `:focus-visible`: it is selected, usually with the keyboard.
- `:active`: it is being pressed.
- `:disabled`: it can't be used.
- `:last-child`: it is the last one inside its parent.
- `:not(...)`: it doesn't match what is in the brackets.

A **pseudo-element** has two colons and styles a part of an element, or adds a decorative part. `::before` and `::after` add something at the start or end, and need a `content` value to appear.

<!-- example -->
### Real-world example: the dot on an order's status

```css styles/components.css
.status::before {
  content: "";
  display: inline-block;
  width: 0.5em;
  height: 0.5em;
  margin-inline-end: 0.4em;
  border-radius: 50%;
  background: currentcolor;
}
```

`currentcolor` is the element's own text color. "Packing" and "Delivered" therefore get a matching dot without any extra rules.

<!-- mistake -->
### Common mistake: putting real information in `content`

Text added with `content` can't be selected or found with the browser's search, and it isn't translated with the page. Use it for decoration only, and keep words such as "Sold out" in the HTML.

## Transitions and Animations
<!-- id: transitions-and-animations; level: intermediate -->

A **transition** smooths the change between two states, for example when the mouse moves over a button. You say which property to watch and how long the change takes.

An **animation** runs by itself, following steps you define in `@keyframes`. Use it for something that happens without the user, such as new data arriving.

`transform` and `opacity` are the smoothest properties to animate, because the browser doesn't have to work out the page layout again.

<!-- example -->
### Real-world example: a photo that grows, and a new order that glows

The product photo grows slightly under the mouse:

```css styles/components.css
.card__image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  transition: transform 300ms ease-out;
}

.card:hover .card__image {
  transform: scale(1.05);
}
```

In the dashboard, a new order's row lights up once and fades to normal:

```css styles/components.css
.orders__new {
  animation: highlight 2s ease-out;
}

@keyframes highlight {
  from {
    background: var(--color-info-surface);
  }
}
```

There is no `to` step, so the row ends with its usual background.

<!-- mistake -->
### Common mistake: ignoring people who avoid motion

Movement makes some people dizzy or sick, and they can turn it off in their device settings. Respect that with `@media (prefers-reduced-motion: reduce)`, as `utilities.css` does.

## Dark Mode
<!-- id: dark-mode; level: intermediate -->

Many people set their device to a dark theme. The `prefers-color-scheme` media query tells you about that choice.

If all your colors are CSS Variables, dark mode needs only one block that gives those variables new values. The buttons, cards and tables don't change at all.

`color-scheme: light dark` tells the browser that the page supports both, so scroll bars and form fields match too.

<!-- example -->
### Real-world example: the shop at night

```css styles/tokens.css
@media (prefers-color-scheme: dark) {
  :root {
    --color-page: #12161f;
    --color-surface: #1d2330;
    --color-text: #e6e9f0;
    --color-muted: #a5aec0;
    --color-line: #343d4f;
    --color-primary: #a9bbff;
```

The blue is lighter here, because the dark blue used on white would be hard to read on a dark page.

<!-- mistake -->
### Common mistake: simply swapping black and white

Colors that are clear on white can be too dim on a dark background. Check the contrast in both themes. Normal text needs a contrast ratio of at least 4.5 to 1, which the browser's developer tools can show you.

## Stacking Contexts
<!-- id: stacking-contexts; level: advanced -->

`z-index` doesn't compare every element with every other one. Some elements form a group, called a **stacking context**. Inside the group, `z-index` sorts the parts. From outside, the whole group is a single layer. A part with `z-index: 9999` can therefore never rise above something that lies over its group.

These often create such a group:

- a positioned element with a number as its `z-index`
- `position: sticky` or `position: fixed`
- `opacity` below 1
- `transform` or `filter`
- `isolation: isolate`, which does only this and changes nothing else

`z-index` itself works only on positioned elements and on items of a Flexbox or Grid.

<!-- example -->
### Real-world example: badges that cover the open menu

```css Extra example
.site-header { position: sticky; top: 0; z-index: 1; }
.site-header .menu { position: absolute; z-index: 9999; }

.card { position: relative; }
.card__badge { position: absolute; z-index: 2; }

/* The fix: each card becomes a group of its own */
.card { isolation: isolate; }
```

The 9999 counts only inside the header. Without the last rule, the cards form no groups, so the browser compares each badge directly with the header, and 2 wins against 1. With `isolation`, the 2 counts only inside the card, and the open menu lies on top.

<!-- mistake -->
### Common mistake: writing larger and larger numbers

If `z-index: 9999` doesn't help, `99999` won't help either. Look for the parent that forms the group, and change the `z-index` there. For windows and menus, `<dialog>` and `popover` are even simpler: the browser shows them above everything.

## Container Queries
<!-- id: container-queries; level: advanced -->

A media query asks how wide the screen is. A **container query** asks how much room a component has. The same product card can sit in a wide main column and in a narrow sidebar, both on the same screen.

It takes two steps:

1. `container-type: inline-size` turns the parent into a **container**. The browser now keeps an eye on its width.
2. `@container (min-width: 25rem)` holds rules for the elements inside.

With `container-name`, you can say which container you mean. Without a name, the nearest one counts. There is also a unit: `1cqi` is 1% of the container's width.

All current browsers have supported this since 2023.

<!-- example -->
### Real-world example: one card for two places

```css Extra example
.card-place {
  container: card / inline-size;
}

.card {
  display: grid;
  gap: var(--space-3);
}

@container card (min-width: 25rem) {
  .card {
    grid-template-columns: 10rem 1fr;
  }
}
```

`container` is the short form for the name and the type. In a place of 25rem or more, the photo sits beside the text. In a sidebar of 15rem, it stays above the text. The card doesn't have to know on which page it is.

<!-- mistake -->
### Common mistake: a card that asks about itself

The rules in `@container` reach only elements **inside** the container. If `.card` itself has the `container-type`, a rule for `.card` finds no container, or a wrong one further out. Put an element around the card and make that one the container.

## Cascade Layers
<!-- id: cascade-layers; level: advanced -->

With `@layer`, you decide which group of rules wins, however long the selectors are. The later layer wins, and rules outside all layers beat every layer. Three details are less well known:

- **`!important` reverses the order.** An important rule in an earlier layer beats one in a later layer, and both beat an important rule outside the layers.
- **Layers can contain layers.** `@layer components.card` is the layer `card` inside `components`.
- **`revert-layer` steps back.** The browser then acts as if the current layer had no rule for this property, and the value from the earlier layers returns.

Layers are most useful when your own CSS meets the CSS of other people.

<!-- example -->
### Real-world example: a calendar from a library

```css Extra example
@layer library, shop;

@import url("calendar.css") layer(library);

@layer shop {
  button {
    background: var(--color-primary);
    color: var(--color-on-primary);
  }

  .calendar button {
    all: revert-layer;
  }
}
```

The shop's short `button` rule beats every selector of the library, even one with an `id`. Inside the calendar, the shop wants the library's own look. `all` stands for every property, so the shop's rules no longer count there.

<!-- mistake -->
### Common mistake: loading the library with a normal `<link>`

Its rules are then outside all layers, so they beat all of your layers. A `<link>` can't name a layer. Load the file with `@import url("…") layer(library)`, and do it before your own rules.

## The :has() Selector and Nesting
<!-- id: has-and-nesting; level: advanced -->

For a long time, a selector could look only inwards: from the card to its button. `:has()` also works the other way round. It selects an element by what is inside it or directly after it:

- `.card:has(.card__badge)`: a card that contains a badge
- `form:has(:invalid)`: a form in which something is still wrong
- `h2:has(+ p)`: a heading that is followed by a paragraph

**Nesting** means writing one rule inside another. `&` stands for the outer selector. `&:hover` is the same element while the mouse is over it, and `.price` without `&` is an element inside it. You can nest `@media` too.

All current browsers have supported both since December 2023.

<!-- example -->
### Real-world example: the chosen way to pay

```css Extra example
.payment {
  padding: var(--space-3);
  border: 2px solid var(--color-line);

  &:has(:checked) {
    border-color: var(--color-primary);
  }

  .payment__hint {
    color: var(--color-muted);
  }

  @media (min-width: 48rem) {
    display: inline-block;
  }
}
```

Each `.payment` is a `<label>` with a radio button inside. When a customer chooses one, the border of the whole box changes. In the past, this needed JavaScript that added a class.

<!-- mistake -->
### Common mistake: gluing names together as in Sass

In the tool Sass, `&__hint` inside `.payment` becomes `.payment__hint`. The browser doesn't join names like that and ignores the rule. Write the full class name, as in the example.

## Subgrid
<!-- id: subgrid; level: advanced -->

A Grid arranges only its direct children. In a product grid, those are the cards. The title, text and price inside a card know nothing about the card next to it. If one title needs two lines, the texts in that row no longer line up.

With `subgrid`, the card uses the rows of the outer Grid instead of making its own. It needs three things:

1. The card is a Grid itself: `display: grid`.
2. It covers one row for each of its parts: `grid-row: span 3`.
3. It takes over these rows: `grid-template-rows: subgrid`.

The same works for columns, for example to line up the labels of a form. All current browsers have supported it since September 2023.

<!-- example -->
### Real-world example: titles, texts and prices in line

```css Extra example
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
  gap: var(--space-4);
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: var(--space-2);
}
```

Each card has a title, a text and a price. The longest title now sets the height of the title row for all cards beside it. The card would also take over the large `gap` of the outer Grid, so it sets a smaller one.

<!-- mistake -->
### Common mistake: forgetting `span`

Without `grid-row: span 3`, the card gets only one row. A subgrid can't add rows of its own, so title, text and price all land in that one row, on top of each other. If you add a fourth part to the card, change the number too.
