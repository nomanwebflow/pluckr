import type { Article } from "../types";

export const article: Article = {
  kind: "guide",
  slug: "google-docs-floating-images-not-downloading",
  title: "Why floating images won't extract from Google Docs",
  description:
    "Image tools and add-ons often skip Google Docs images set to Wrap text, Break text, Behind text or In front of text. Learn why, and how to get them out.",
  updated: "2026-11-27",
  readingMinutes: 4,
  summary: [
    "Google Docs has two kinds of images. An in-line image sits in the text like a word. A floating image has a layout such as Wrap text, Break text, Behind text or In front of text. Tools built on Google Apps Script often read only in-line images, and Pluckr does too, so floating images do not show in the list.",
    "The fix takes a few seconds: click the image, choose In line, then extract again. The layout change does not change the image pixels, and you can set the old layout again after you extract.",
  ],
  sections: [
    {
      id: "why-skipped",
      title: "Why are floating images missing when you extract images from a Google Doc?",
      blocks: [
        {
          type: "p",
          html: 'Add-ons read a Doc through Google Apps Script, and Apps Script keeps the two kinds of image apart. The call that returns the images of a Doc returns only <a href="https://developers.google.com/apps-script/reference/document/inline-image" target="_blank" rel="noopener">in-line images</a>. A floating image is a different object, a <a href="https://developers.google.com/apps-script/reference/document/positioned-image" target="_blank" rel="noopener">positioned image</a>, that is attached to a paragraph and not placed in the text. A tool that asks only for in-line images does not see it.',
        },
        {
          type: "p",
          html: 'The layout of an image decides its kind. <a href="https://support.google.com/docs/answer/97447" target="_blank" rel="noopener">Google\'s help page on images</a> lists five layouts: <strong>In line</strong>, <strong>Wrap text</strong>, <strong>Break text</strong>, <strong>Behind text</strong> and <strong>In front of text</strong>. A new image is In line. Any of the other four makes it a floating image.',
        },
      ],
    },
    {
      id: "what-pluckr-reads",
      title: "Which Google Docs images does Pluckr find?",
      blocks: [
        {
          type: "p",
          html: "Pluckr finds every in-line image in the body of the Doc, in every document tab, and in tables. It does not find these images yet:",
        },
        {
          type: "ul",
          items: [
            "Floating images: Wrap text, Break text, Behind text and In front of text.",
            "Images in headers, footers and footnotes.",
            "Drawings made with <strong>Insert &gt; Drawing</strong>, because Apps Script does not treat a drawing as an image.",
          ],
        },
        {
          type: "p",
          html: "If the Doc has only these kinds of images, the sidebar says <strong>No images found in this document</strong>. Pluckr counts only the images that it lists, so skipped images never use your free 50.",
        },
      ],
    },
    {
      id: "method-1-in-line",
      title: "Method 1: set the image to In line, then extract",
      blocks: [
        {
          type: "p",
          html: "This method works for every floating image, and it is free. When the image is In line, it is an in-line image, so Pluckr and other tools that read in-line images can find it.",
        },
        {
          type: "ol",
          items: [
            "Click the floating image in the Doc.",
            "In the bar that shows under the image, click <strong>In line</strong>. You can also right-click the image and choose <strong>Image options &gt; Text wrapping &gt; In line</strong>.",
            "Do the same for each floating image that you need.",
            "In the Pluckr sidebar, click the refresh button at the top to extract the images again. The images now show in the list.",
          ],
        },
        {
          type: "callout",
          title: "In line moves the image",
          html: "An in-line image moves with the text, so the page layout can change. The image file stays the same. After you download the images, press <strong>Ctrl+Z</strong> (<strong>Cmd+Z</strong> on a Mac) to undo the layout change, or set the old layout again. If you do not want to change a shared Doc, make a copy with <strong>File &gt; Make a copy</strong> and work in the copy.",
        },
      ],
    },
    {
      id: "method-2-headers",
      title: "Method 2: copy header, footer and footnote images into the body",
      blocks: [
        {
          type: "p",
          html: "An image in a header, a footer or a footnote is not in the body, so the layout fix does not help. Copy the image into the body instead.",
        },
        {
          type: "ol",
          items: [
            "Click the image in the header, footer or footnote and press <strong>Ctrl+C</strong> (<strong>Cmd+C</strong> on a Mac).",
            "Click in an empty line in the body and press <strong>Ctrl+V</strong> (<strong>Cmd+V</strong> on a Mac).",
            "Make sure that the pasted image is In line, then extract the images again.",
            "Delete the pasted copy when you are done.",
          ],
        },
      ],
    },
    {
      id: "comparison",
      title: "Which fix should you use?",
      blocks: [
        {
          type: "table",
          columns: ["Where the image is", "Why it is skipped", "Fix"],
          rows: [
            [
              "Body, set to Wrap text, Break text, Behind text or In front of text",
              "It is a positioned image, not an in-line image",
              "Set it to In line",
            ],
            [
              "Header, footer or footnote",
              "It is not in the body",
              "Paste a copy into the body",
            ],
            [
              "Drawing (Insert > Drawing)",
              "Apps Script does not treat it as an image",
              "Download the drawing from the drawing editor, or take a screenshot",
            ],
          ],
        },
        {
          type: "p",
          html: 'When all the images are in line, see <a href="/guides/download-all-images-from-google-docs">how to download all images from a Google Doc</a> to get them as one ZIP.',
        },
      ],
    },
  ],
  faq: [
    {
      q: "Why does my add-on say no images were found in my Google Doc?",
      a: "The images are probably floating images, or they are in a header, a footer or a footnote. Many add-ons, Pluckr too, read only in-line images in the body. Click each image, choose In line, then extract again.",
    },
    {
      q: "Does changing an image to In line reduce its quality?",
      a: "No. The layout controls only where the image sits on the page. The image file stays the same, and you can set the old layout again after you extract.",
    },
    {
      q: "Will Pluckr support floating images later?",
      a: "Pluckr does not support floating images yet. Set them to In line before you extract. Pluckr finds every in-line image in the body, in tables and in every tab.",
    },
    {
      q: "Do skipped images count toward the free plan?",
      a: "No. The free plan counts an image the first time you copy or download it. Pluckr cannot copy or download an image that it does not list.",
    },
  ],
  related: [
    "download-all-images-from-google-docs",
    "download-google-docs-images-in-order",
    "see-image-file-size-in-google-docs",
  ],
};
