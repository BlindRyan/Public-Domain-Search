# Public Domain Finder

Search free, public domain audio, books, images and video from several archives at once:
the Internet Archive (including LibriVox and the Prelinger Archives), Project Gutenberg,
Wikimedia Commons, Openverse, the Art Institute of Chicago, the Metropolitan Museum of Art,
the NASA Image and Video Library, the Library of Congress, Wikisource, Europeana,
Japan Search, the National Library of Norway, Wellcome Collection (UK), Auckland Museum
(New Zealand), Museums Victoria (Australia) and the Cleveland Museum of Art.

**Use it:** https://blindryan.github.io/Public-Domain-Search/

## Install it

- **Windows program:** [installer](https://github.com/BlindRyan/Public-Domain-Search/releases/latest/download/Public-Domain-Finder-Setup.exe)
  or [portable version](https://github.com/BlindRyan/Public-Domain-Search/releases/latest/download/Public-Domain-Finder-Portable.exe)
- **Windows, Mac, Linux, Chromebook:** install it from Edge, Chrome or Safari as an app
- **iPhone, iPad, Android:** add it to your home screen

Step-by-step instructions for each: [INSTALL.md](INSTALL.md)

## Built for screen readers and magnifiers

- Every result is a heading (press H in JAWS or NVDA to move between results).
- A spoken summary when a search finishes, and focus moves to the results.
- Archives that can't be reached are reported, not silently missing.
- Text size up to 250%, light, dark and yellow-on-black high contrast colours (remembered).
- One column at any zoom level: no sideways scrolling.
- Audio and video play right on the page with standard, keyboard-accessible players.

## Public domain status

Each result shows what its archive says about its rights. Most items are public domain in the
United States; rules differ between countries, so check before publishing or selling.

## How it works

The website is a single `index.html` page. The Windows program (in `desktop/`) shows the
same page in its own window using Electron; GitHub Actions builds it, and pushing a version
tag such as `v1.0.1` publishes a new release.

Searches go directly from the visitor's browser to each
archive's public search service; nothing is stored except the visitor's own display settings.
You can share a search by its address, for example `?q=jazz`.
