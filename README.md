# ChartingPoint website

First website build for **chartingpoint.com**. Prepared December 9, 2026.

## Open the website

Unzip the package and open **index.html** in your browser. Keep the other files beside it. No installation, build command or paid service is needed to review the files.

The page includes the selected serif layout and blue palette, broad service offering, approach, value propositions, FAQ, mobile navigation and a Google Form inquiry link.

## Connect the inquiry form

Open **site-config.js** in a text editor. Paste the published Google Form responder link between the quotes after **googleFormUrl**. Use the respondent link ending in **/viewform**, or Google's **forms.gle** short link. Do not use the form editor URL.

Leave **contactEmail** blank until the address is active and tested. Add the working address when ready if you want it shown below the inquiry button.

The empty configuration deliberately shows “Inquiry form coming soon.” Once a valid Form link is added, the contact button becomes “Discuss your practice” and opens the form in a new tab. This checks the link's format, not whether the Form is published or accepting responses. Test it while signed out.

## What is in the package

| File | Purpose |
| --- | --- |
| index.html | Page content and layout |
| styles.css | Blue visual design and responsive layouts |
| main.js | Mobile menu and inquiry-link activation |
| site-config.js | Google Form link and optional active contact email |
| assets/mark.svg | ChartingPoint mark and browser favicon |
| CNAME | Proposed custom domain: chartingpoint.com |
| .nojekyll | Allows direct static-file serving on GitHub Pages |
| README.md | This quick-start guide |
| LAUNCH_SETUP.md | Form, branded email, GitHub and GoDaddy setup plan with official sources |

The public page uses local assets and system fonts. There is no dependency installation, analytics script, cookie banner, account login, patient-data collection or website form processor in this build. Inquiries will be handled in the Google Form you connect.

## Publish when ready

1. Review the page and confirm that the services described are ready to offer.
2. Create and test the Google Form and the chosen business email setup. Use **LAUNCH_SETUP.md**.
3. Add the Form responder link and any active public email to **site-config.js**.
4. Choose the GitHub repository. Upload the website files and the assets folder at the publishing root, preserving their names and structure.
5. Complete the hosting-use check in **LAUNCH_SETUP.md**. If using GitHub Pages, configure its publishing source and custom domain, then connect GoDaddy DNS and HTTPS using the account-specific instructions.
6. Test the live site at chartingpoint.com and www.chartingpoint.com, mobile navigation, the FAQ, every contact link and one real test inquiry.

The CNAME file does not change your GoDaddy settings or activate hosting. The included setup guide covers the remaining connection steps.

## Editing

- Edit copy in **index.html**.
- Change brand colors in the first block of **styles.css**.
- Update **site-config.js** whenever the Form or public email changes.
- Keep passwords, email credentials and API keys out of all website files.
- The separate single-file HTML preview is a review copy. The ZIP is the maintainable source package.

## Current status

Website files created. Google Form, branded mailboxes, GitHub repository, DNS and production hosting remain to be connected. No messages have been sent and no subscriptions have been purchased.

