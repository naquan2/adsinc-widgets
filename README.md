# adsinc-widgets

UI code for MyadsInc's visual Meta Ads reports. This repository contains only drawing code (CSS and JavaScript). It contains no report data, accounts or customer information.

## Usage

```html
<script>window.R = { /* report data, see the keys in the MyadsInc report spec */ };</script>
<script src="https://cdn.jsdelivr.net/gh/naquan2/adsinc-widgets@1/report.js"></script>
```

The script adds its own style and a `<div id="rp">` if the page has none, then draws every key of `window.R`. A key that is left out is not drawn.

## Build

`report.js` is generated from the report template in the private MyadsInc docs:

```
node build.js <path>/mau-bao-cao-truc-quan.html
```

After a change, commit `report.js` and tag a new `v1.x.y` so `@1` on jsDelivr picks it up. A breaking change to the data keys needs `v2`.
