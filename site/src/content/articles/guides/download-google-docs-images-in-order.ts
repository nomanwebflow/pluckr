import type { Article } from "../types";

export const article: Article = {
  kind: "guide",
  slug: "download-google-docs-images-in-order",
  title: "How to download Google Docs images in document order",
  description:
    "The web page download names Google Docs images image1, image2 and so on, and the numbers do not always follow the Doc. Learn three ways to get the files in order.",
  updated: "2026-11-14",
  readingMinutes: 5,
  summary: [
    "The zipped web page download names images image1.png, image2.png and so on, and people report that the numbers do not always match the order in the Doc. The HTML file in the same ZIP lists the images in the right order. You can rename the files by hand from it, run a short script, or use Pluckr.",
    "Pluckr lists the images in the order of the Doc and names them image-01, image-02 and so on, on the free plan. Pro adds bulk rename from one pattern, such as {doc}-{n}.",
  ],
  sections: [
    {
      id: "why-names-are-out-of-order",
      title: "Why are Google Docs image file names out of order?",
      blocks: [
        {
          type: "p",
          html: 'When you choose <strong>File &gt; Download &gt; Web Page (.html, zipped)</strong>, Google Docs saves each image as <code>image1.png</code>, <code>image2.png</code> and so on. Google does not document how it picks the numbers, and <a href="https://forum.codeproject.com/post/4210830" target="_blank" rel="noopener">a report on the CodeProject forum</a> says that they do not follow the order in which the images appear in the Doc. So <code>image1.png</code> is not always the first picture.',
        },
        {
          type: "p",
          html: "The order matters when the images go into a blog post, a CMS or a design file in sequence. The good news is that the same ZIP has the answer. The HTML file shows the images in the order of the Doc, because it is the Doc, written top to bottom.",
        },
        {
          type: "callout",
          title: "Check your own export first",
          html: "Open the HTML file in the ZIP in a browser and compare it with the images folder. If <code>image1</code>, <code>image2</code> and so on already follow the page, your export is in order and you can stop here.",
        },
      ],
    },
    {
      id: "method-1-rename-by-hand",
      title: "Method 1: read the order from the HTML file and rename by hand",
      blocks: [
        {
          type: "p",
          html: "This method is free and needs no code. It suits a Doc with a few images.",
        },
        {
          type: "ol",
          items: [
            "Open the Doc and choose <strong>File &gt; Download &gt; Web Page (.html, zipped)</strong>.",
            "Unzip the file. You get an HTML file and an <strong>images</strong> folder.",
            "Open the HTML file in a text editor and search for <code>images/</code>. Each match is one image, in the order of the Doc.",
            "Rename the files in the images folder to match, for example <code>01-hero.png</code>, <code>02-chart.png</code>. On a Mac, Finder can rename many files at once. On Windows, PowerRename in Microsoft PowerToys can.",
          ],
        },
      ],
    },
    {
      id: "method-2-script",
      title: "Method 2: copy the images in order with a short script",
      blocks: [
        {
          type: "p",
          html: "This method is free and fast for a long Doc, but it needs Python. The script reads the image order from the HTML file and copies each image to a new <strong>in-order</strong> folder as <code>image-01</code>, <code>image-02</code> and so on. It keeps the original files.",
        },
        {
          type: "ol",
          items: [
            "Download the Doc as a zipped web page and unzip it.",
            "Save the script below as <code>order.py</code> in the unzipped folder, next to the HTML file.",
            "Open a terminal in that folder and run <code>python3 order.py</code>.",
          ],
        },
        {
          type: "code",
          code: 'import pathlib, re, shutil\n\nhtml = next(pathlib.Path(".").glob("*.html")).read_text(encoding="utf-8")\nout = pathlib.Path("in-order")\nout.mkdir(exist_ok=True)\norder = []\nfor src in re.findall(r\'src="(images/[^"]+)"\', html):\n    if src not in order:\n        order.append(src)\nfor n, src in enumerate(order, start=1):\n    shutil.copy(src, out / f"image-{n:02d}{pathlib.Path(src).suffix}")\nprint(f"Copied {len(order)} images to the in-order folder.")',
        },
        {
          type: "p",
          html: "If the same image appears twice in the Doc, the script keeps it once, at its first place.",
        },
      ],
    },
    {
      id: "method-3-pluckr",
      title: "Method 3: download the images in order with Pluckr",
      blocks: [
        {
          type: "p",
          html: "Pluckr reads the images from the Doc itself, so the list is in the order of the Doc. That includes images in tables, and every document tab, in the order of the tabs. Pluckr names the files <code>image-01</code>, <code>image-02</code> and so on in that order, so the ZIP is in order on the free plan.",
        },
        {
          type: "ol",
          items: [
            "Open the Doc and choose <strong>Extensions &gt; Pluckr &gt; Extract images</strong>.",
            "Check the list. It runs from the top of the Doc to the bottom.",
            "Click <strong>Download originals</strong> to get every image in one ZIP, named in order.",
          ],
        },
        {
          type: "h3",
          text: "How do you give the files your own names, in order?",
        },
        {
          type: "p",
          html: "With Pro, open <strong>Bulk rename</strong> and type one pattern. <code>{n}</code> is the number, <code>{doc}</code> the file name of the Doc, <code>{alt}</code> the alt text and <code>{name}</code> the current name. The default pattern <code>{doc}-{n}</code> turns the images of a Doc called <em>Spring launch</em> into <code>spring-launch-01</code>, <code>spring-launch-02</code> and so on. You can set the start number, and Pluckr shows a preview of the first names before you apply them. Pro costs {{price}} once.",
        },
        {
          type: "p",
          html: 'In Google Slides, Pluckr names the pictures by slide, such as <code>slide-03-image-01</code>, so they sort in the order of the deck. See <a href="/guides/extract-images-from-google-slides">how to extract images from Google Slides</a>.',
        },
      ],
    },
    {
      id: "comparison",
      title: "How do the three ways to get images in order compare?",
      blocks: [
        {
          type: "p",
          html: "Renaming by hand is free but slow. The script is free and fast, but needs Python. Pluckr names the files in order with no extra step, and Pro lets you choose the names.",
        },
        {
          type: "table",
          columns: ["", "Rename by hand", "Script", "Pluckr"],
          highlight: 3,
          rows: [
            ["Files in the order of the Doc", true, true, true],
            ["Needs code", false, true, false],
            ["Your own names", "Type each one", "Edit the script", "One pattern (Pro)"],
            ["Cost", "Free", "Free", "Free for 50 images, then Pro ({{price}} once)"],
          ],
        },
        {
          type: "p",
          html: 'To give each file a name that helps search, see <a href="/guides/google-docs-to-wordpress-images">how to export Google Docs images to WordPress</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      q: "Why does the web page download number Google Docs images out of order?",
      a: "Google does not document how it numbers the files, and people report that the numbers do not always follow the Doc. The HTML file in the same ZIP lists the images in the right order, so use it to rename the files.",
    },
    {
      q: "Does Pluckr keep images from tables and tabs in order?",
      a: "Yes. Pluckr lists the images in the order of the Doc, including images in tables. It goes through the document tabs in the order of the tabs.",
    },
    {
      q: "Can I number the files from a different number?",
      a: "Yes, with Pro. In Bulk rename, set the start number. The pattern {doc}-{n} then counts up from it.",
    },
    {
      q: "Does renaming in Pluckr change my Doc?",
      a: "No. Bulk rename changes the names in the sidebar and in the download. The Doc stays as it is.",
    },
    {
      q: "Is downloading the images in order free?",
      a: "Yes. The free plan names the files image-01, image-02 and so on in the order of the Doc, for up to 50 images per Google account. Custom names from a pattern need Pro.",
    },
  ],
  related: [
    "download-all-images-from-google-docs",
    "google-docs-to-wordpress-images",
    "google-docs-floating-images-not-downloading",
  ],
};
