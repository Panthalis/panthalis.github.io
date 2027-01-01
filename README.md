# Paul Fitzpatrick: technology portfolio

**Live site: [panthalis.github.io](https://panthalis.github.io/)**

A one-page portfolio drawn as a metro map. Each line is a business where I led technology, and each station is a type of technology I was responsible for there. It covers the platforms, products and standards I have worked with in more than 20 years, the results they delivered and my career record.

I am a technology executive with experience as a CIO, general manager and head of technology. You can [contact me on LinkedIn](https://www.linkedin.com/in/pauljosephfitzpatrick).

## What you can do on the site

- Select a station on the map to go to the technologies in that category.
- Select an employer to highlight its line and everything I used there.
- Read the results, career history and published case studies.

Security, building access and service provider products are listed without the employer, on purpose.

## How it is built

The site is plain HTML, CSS and JavaScript, hosted on GitHub Pages. It has no framework, build step, cookies or tracking code.

| File | What it is for |
| --- | --- |
| `index.html` | All of the content, including the map |
| `style.css` | Colours, layout, and the phone and tablet views |
| `script.js` | The employer filter |
| `fonts/` | The Figtree font and its licence |
| `share.png` | The picture shown when the link is shared |
| `404.html` | The page shown for an address that does not exist |
| `robots.txt` | Tells search engines they can list the site |

- **Privacy:** the page loads nothing from other websites.
- **Security:** a content security policy at the top of `index.html` blocks any script, style, font or image that is not in this repository. If you add something from another website, update the policy or it will not load.
- **Accessibility:** the site works with a keyboard and a screen reader, and turns off movement for visitors who ask for that. The content can be read without JavaScript.

## Make a change

1. Create a branch and make your edit.
2. Check it on your computer. In the repository folder, run `python3 -m http.server` and open `http://localhost:8000`.
3. Open a pull request to `main`. When it is merged, GitHub Pages usually updates the site within a few minutes.

If you change a technology in `index.html`, also update the entry counts on the map and the total beside the employer buttons.

## Licence

The code is available under the [MIT License](LICENSE), so you can use, change and share it if you keep the licence notice.

The licence does not cover my name, career history, results or other written content about me, or `share.png`. Please replace these with your own before you publish a copy.

Figtree has its own licence, the [SIL Open Font License 1.1](fonts/OFL.txt). Product and company names belong to their owners.
