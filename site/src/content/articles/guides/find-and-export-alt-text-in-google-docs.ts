import type { Article } from "../types";

export const article: Article = {
  kind: "guide",
  slug: "find-and-export-alt-text-in-google-docs",
  title: "How to find and export alt text in Google Docs",
  description:
    "Google Docs shows alt text one image at a time and cannot export it. Learn how to find the images with no alt text and export all alt text as CSV or JSON.",
  updated: "2026-11-17",
  readingMinutes: 5,
  summary: [
    "Google Docs has no list of images without alt text and no way to export alt text. You can check each image by hand, use an accessibility add-on, or use Pluckr.",
    "Pluckr lists every image with its alt text and filters to the ones that have none, for free. Pro lets you write alt text in the sidebar and export it all as a CSV or JSON file.",
  ],
  sections: [
    {
      id: "can-docs-list-alt-text",
      title: "Can Google Docs show which images have no alt text?",
      blocks: [
        {
          type: "p",
          html: "Google Docs cannot list the images that have no alt text. You see the alt text of one image at a time: right-click the image and choose <strong>Alt text</strong>, or select it and press <strong>Ctrl+Alt+Y</strong> (<strong>Cmd+Option+Y</strong> on a Mac). Docs also has no way to export the alt text of all images to a file.",
        },
        {
          type: "p",
          html: "Alt text matters in two places. Screen readers read it aloud to people who cannot see the image. And when a Doc becomes a web page or a blog post, the alt text goes with each image into the page.",
        },
      ],
    },
    {
      id: "method-1-by-hand",
      title: "Method 1: check each image by hand",
      blocks: [
        {
          type: "p",
          html: "This method is free and needs no add-on. It suits a short Doc.",
        },
        {
          type: "ol",
          items: [
            "Right-click the first image and choose <strong>Alt text</strong>.",
            "If the box is empty, type a short description and click <strong>OK</strong>.",
            "Repeat for each image in the Doc, including images in tables and in every tab.",
          ],
        },
        {
          type: "p",
          html: "To keep a record, copy each alt text into a spreadsheet as you go. Docs has no faster way to collect them.",
        },
      ],
    },
    {
      id: "method-2-accessibility-add-ons",
      title: "Method 2: use an accessibility add-on",
      blocks: [
        {
          type: "p",
          html: 'Accessibility add-ons check a Doc for missing alt text. <a href="https://www.grackledocs.com/" target="_blank" rel="noopener">Grackle Docs</a> groups the images without alt text in its Images tab. The <a href="https://workspace.google.com/marketplace/app/good_dog_a11y_checker/627993467529" target="_blank" rel="noopener">Good Dog a11y Checker</a> listing says it finds missing or low quality alt text and lets you add or mark an image as decorative. These tools check the whole Doc for accessibility, not only images. In the listings we checked, none of them export the alt text to a spreadsheet.',
        },
      ],
    },
    {
      id: "method-3-pluckr",
      title: "Method 3: find, write and export alt text with Pluckr",
      blocks: [
        {
          type: "p",
          html: "Pluckr lists every image in the Doc with its alt text under the preview. An image with no alt text shows <strong>Add alt text</strong> instead. The <strong>No alt text</strong> switch at the top of the list shows only those images, with a count. Listing and filtering are free.",
        },
        {
          type: "ol",
          items: [
            "Open the Doc and choose <strong>Extensions &gt; Pluckr &gt; Extract images</strong>.",
            "Click <strong>No alt text</strong> at the top of the list. The number next to it is how many images have none.",
            "With Pro, click <strong>Add alt text</strong> under an image, type the text and save it. Pluckr writes it into the Doc.",
            "To export, open <strong>Output settings</strong> and tick <strong>Add alt text files (CSV and JSON)</strong>. Then download the ZIP or save to Drive.",
          ],
        },
        {
          type: "h3",
          text: "What is in the alt text export?",
        },
        {
          type: "p",
          html: "The download holds <code>images-metadata.csv</code> and <code>images-metadata.json</code>, with one row for each exported image. The CSV opens in Google Sheets or Excel. It has these columns:",
        },
        {
          type: "code",
          code: "filename,original_name,alt_title,alt_description,width,height,format,link_url",
        },
        {
          type: "p",
          html: "<code>filename</code> is the name of the file in the download, so the row matches the image even after a bulk rename. <code>alt_description</code> is the alt text. <code>link_url</code> is the link on the image, if it has one.",
        },
        {
          type: "callout",
          title: "You write the alt text",
          html: "Pluckr does not write alt text for you. You type it, and Pluckr saves it into the Doc and the export. Alt text editing and the export are Pro features, {{price}} once.",
        },
        {
          type: "p",
          html: "The same tools work in Google Slides, for every picture on every slide.",
        },
      ],
    },
    {
      id: "comparison",
      title: "How do the three ways to manage alt text compare?",
      blocks: [
        {
          type: "p",
          html: "Checking by hand is free but slow. Accessibility add-ons find missing alt text inside a full accessibility check. Pluckr lists and filters the images for free, and Pro adds editing and a CSV or JSON export.",
        },
        {
          type: "table",
          columns: ["", "By hand", "Accessibility add-ons", "Pluckr"],
          highlight: 3,
          rows: [
            ["List the images with no alt text", false, true, true],
            ["Write and save alt text", "One image at a time", true, "Pro"],
            ["Export alt text as CSV or JSON", false, "Not in the listings we checked", "Pro"],
            ["Cost", "Free", "Check each listing", "Free to list, Pro ({{price}} once) to edit and export"],
          ],
        },
        {
          type: "p",
          html: 'To take the images and their alt text to a blog, see <a href="/guides/google-docs-to-wordpress-images">how to export Google Docs images to WordPress</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I add alt text to an image in Google Docs?",
      a: "Right-click the image and choose Alt text, or select the image and press Ctrl+Alt+Y (Cmd+Option+Y on a Mac). Type the description and click OK.",
    },
    {
      q: "How can I see which images in a Doc have no alt text?",
      a: "Google Docs cannot show it. Open the Doc in Pluckr and click No alt text. The list then shows only the images without alt text, with a count. This is free.",
    },
    {
      q: "Can I export alt text to Google Sheets?",
      a: "Yes. Export the alt text with Pluckr Pro, then open images-metadata.csv in Google Sheets with File > Import.",
    },
    {
      q: "Does Pluckr write the alt text with AI?",
      a: "No. You type the alt text. Pluckr saves it into the Doc and includes it in the export.",
    },
    {
      q: "Does the alt text export include image sizes?",
      a: "Yes. Each row has the width, the height and the format of the exported image, with the file name, the alt text and the link.",
    },
  ],
  related: [
    "google-docs-to-wordpress-images",
    "export-google-docs-to-markdown-with-images",
    "see-image-file-size-in-google-docs",
  ],
};
