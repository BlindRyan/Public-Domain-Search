# Archives in Public Domain Finder

Public Domain Finder can search 31 archives from around the world. They fall into three groups:

- **Searched automatically:** these need nothing from you.
- **Switched off to start with:** these work without a key, but they couldn't be confirmed when they were added. Switch them on and try them.
- **Need a free key:** these stay unavailable until you enter a key for them. The steps for getting each key are below.

You choose which archives to search under **Archives to search**, below the search box. Your choices are remembered on your own computer.

Each result shows what its archive says about its rights. Most items are in the public domain in the United States, but copyright rules differ between countries. If you plan to publish or sell something, check its status where you live, and follow the item's link to read the archive's own notes.


## Searched automatically

| Archive | Country | What it has | What is shown |
|---|---|---|---|
| Internet Archive | USA | Audio, old radio, LibriVox audiobooks, films, books | Public domain items, LibriVox, Prelinger films, Gutenberg texts |
| Project Gutenberg | USA | Books | Books out of copyright in the USA |
| Wikimedia Commons | Worldwide | Images, audio, video | Public domain and CC0 files only |
| Openverse | Worldwide | Images, audio | Public Domain Mark and CC0 only |
| Art Institute of Chicago | USA | Art | Public domain artworks |
| The Metropolitan Museum of Art | USA | Art | Public domain artworks |
| NASA Image and Video Library | USA | Images, video, audio | NASA media (generally not copyrighted) |
| Library of Congress | USA | Recordings, photos, books, maps, films | Items from 1930 or earlier (recordings 1925 or earlier) |
| Wikisource | Worldwide (English) | Texts, poems, speeches | Works marked public domain |
| Europeana | Europe | Recordings, books, pictures, films from thousands of institutions | Public Domain Mark and CC0 only |
| Japan Search | Japan | Books, pictures, art (includes the National Diet Library) | Public Domain Mark and CC0 only |
| National Library of Norway | Norway | Books, pictures, maps | Items it marks public domain |
| Wellcome Collection | UK | Medicine and science: prints, books, pictures | Public Domain Mark and CC0 only |
| Auckland Museum | New Zealand | Photographs, paintings | "No known copyright restrictions" |
| Museums Victoria | Australia | Pictures, rare books | Public domain pictures |
| Cleveland Museum of Art | USA | Art | CC0 artworks |
| Minneapolis Institute of Art | USA | Art | Public domain artworks |
| Open Library | Worldwide | Scanned books you can read online | Public domain scans |

When this list was last checked, Project Gutenberg, the Art Institute of Chicago and the Library of Congress sometimes couldn't be reached. When an archive can't be reached, Public Domain Finder says so after the search. Expand **Results from each archive** to see which ones answered.


## Switched off to start with

These need no key, but they couldn't be confirmed when they were added. To try one, tick it under **Archives to search** and search. Then expand **Results from each archive** to see whether it answered.

| Archive | Country | What it has |
|---|---|---|
| Finna | Finland | Finnish museums, libraries and archives (items marked free to use) |
| National Gallery of Denmark (SMK) | Denmark | Public domain artworks |
| Gallica | France | Books, pictures, maps and recordings from the National Library of France |
| IMSLP sheet music | Canada | Public domain sheet music (public domain in Canada; check before use elsewhere) |
| Trove | Australia | Pictures, books and music from Australian libraries (free to view online; check rights). Without a key it allows 10 searches a minute. |
| DigitalNZ | New Zealand | New Zealand libraries, museums and archives (items free to use and change) |
| Smithsonian Institution | USA | CC0 pictures from 19 museums. Without a key it uses a shared demonstration key that runs out quickly, so it works best once you add your own free key. |


## Need a free key

| Archive | Country | What it has |
|---|---|---|
| Freesound | Worldwide | CC0 sound effects and field recordings, playable on the page |
| Flickr Commons | Worldwide | Photos from libraries and archives with no known copyright restrictions |
| Te Papa | New Zealand | Museum of New Zealand images with no known copyright restrictions |
| Biodiversity Heritage Library | Worldwide | Natural history books and journals (mostly public domain) |
| Digital Public Library of America (DPLA) | USA | Millions of items from US libraries ("unlimited re-use" only) |
| US National Archives | USA | Government records, photos, films and recordings (generally public domain) |

Smithsonian, Europeana, Trove and DigitalNZ also accept your own key. It's optional, but it lets you search more often. When you save a Smithsonian key, it is switched on for you.


## Getting keys

Every key here is free. Most need an email address and a short form. Some forms ask for an "application name" or a "description": something like *Public Domain Finder, personal use* is fine.

When you get a key, copy it exactly. Keys are long strings of letters and numbers. Then enter it in Public Domain Finder as described in **Entering your keys**, below.

### Freesound
1. Create a free account at https://freesound.org (choose **Join**), and confirm your email.
2. Sign in, then go to https://freesound.org/apiv2/apply
3. Fill in a name and a short description, accept the terms, and submit.
4. The page then lists your credentials. Copy the value called **Client secret/Api key**. That is your key; the "Client id" is not needed.

### Flickr Commons
1. Sign in to Flickr (create a free account at https://www.flickr.com if needed).
2. Go to https://www.flickr.com/services/apps/create/apply/
3. Choose **Apply for a non-commercial key**.
4. Fill in an app name and description, tick the two agreement boxes, and submit.
5. Copy the **Key**. You don't need the "Secret".

### Te Papa (Museum of New Zealand)
1. Go to https://data.tepapa.govt.nz/docs/register.html
2. Fill in your email address, first and last name, a key description and an organisation (your own name is fine), and agree to the terms of use.
3. Choose **Submit**. The key is emailed to you.

### Biodiversity Heritage Library
1. Go to https://www.biodiversitylibrary.org/getapikey
2. If asked, create a free account and sign in.
3. Fill in the short form and submit. Your key is shown on the page or emailed to you.

### Digital Public Library of America (DPLA)
DPLA has no sign-up form. You request a key with one command, and it is emailed to you.

**On Windows:**
1. Press the Windows key, type **PowerShell**, and press Enter.
2. Type this, using your own email address in place of the example, and press Enter:
   `Invoke-WebRequest -Method Post -Uri "https://api.dp.la/v2/api_key/you@example.com"`
3. Check your email (and your junk mail folder) for a message from DPLA with a 32-character key.

**On a Mac:** open **Terminal** (in Applications, Utilities) and type this, with your own email address:
`curl -X POST https://api.dp.la/v2/api_key/you@example.com`

### US National Archives
Send an email to **Catalog_API@nara.gov** asking for a Catalog API key for personal use. They reply with the key, usually within a few working days.

### Smithsonian (optional)
Without a key, the Smithsonian uses a shared demonstration key that allows only a limited number of searches each hour. To search more often:
1. Go to https://api.data.gov/signup/
2. Fill in your first name, last name and email address, and submit.
3. Your key is shown on the page and emailed to you.

### Europeana (optional)
Without a key, Europeana uses a shared demonstration key. To use your own:
1. Create a free account at https://www.europeana.eu and sign in.
2. Go to https://www.europeana.eu/en/account/api-keys
3. Tick the box to confirm you accept the API key terms of use, then choose **Request a personal API key**.
4. Copy the key that appears.

### Trove (optional)
1. Create a free account at https://trove.nla.gov.au and sign in.
2. Select your username, then **My Profile**, then the **For developers** tab.
3. Fill in the form to apply for an API key (choose non-commercial use).

### DigitalNZ (optional)
1. Create a free account at https://digitalnz.org and sign in.
2. Open the menu under your name and choose **My API key**.


## Entering your keys

1. Open Public Domain Finder.
2. Below the search options, find **Archive keys** and open it (press Enter or Space on it).
3. Each archive that takes a key has its own box, labelled with the archive's name. Paste your key into the right box.
4. Choose **Save keys**. Public Domain Finder tells you which archives were switched on.

Keys are kept only in the browser or program where you entered them. They aren't sent anywhere except to that archive when you search. If you use Public Domain Finder in more than one browser, or as the Windows program as well as on the web, enter your keys in each one. To remove a key, clear its box and choose **Save keys**.


## Archives that couldn't be included

- **New York Public Library Digital Collections**, **LibriVox**, **Canadiana** and **Spain's National Library**: they don't allow searches from a web page, or have no public search service. LibriVox audiobooks are still found through the Internet Archive.
- **Rijksmuseum** (Netherlands): already included through Europeana.
- **Harvard Art Museums**, **Victoria and Albert Museum**: their images aren't released as public domain.
- **Deutsche Digitale Bibliothek** (Germany): needs a key and wasn't set up in this version. Much of its content is also in Europeana.
- **Standard Ebooks**: its full catalogue feeds are only for its Patrons Circle members.
- **Musopen**: has no public search service.
- **Danish National Museum**: its search couldn't be reached.

If you know of another public domain archive, it can probably be added. Open an issue at https://github.com/BlindRyan/Public-Domain-Search/issues
