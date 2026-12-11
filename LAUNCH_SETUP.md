# ChartingPoint website, inquiries and email setup

Prepared December 9, 2026. This is a setup plan, not a record of completed account, domain or email changes.

## Recommended arrangement

- **Domain:** Keep `chartingpoint.com` at GoDaddy.
- **Website source:** Store the static HTML, CSS, JavaScript and assets in the chosen GitHub repository.
- **Website hosting:** GitHub Pages is the intended host, subject to the usage check below.
- **Inquiries:** Link “Discuss your practice” to the published Google Form responder URL.
- **Business email:** Google Workspace is a practical recommendation because the inquiry form and response sheet will also use Google tools. Confirm the provider, administrator, users and subscription before buying anything. Google Workspace is an email service choice; buying the domain at GoDaddy does not establish a Google Workspace mailbox. [Domain and service settings](https://knowledge.workspace.google.com/admin/domains/settings-managed-by-your-domain-host)

## Create only the email addresses that will be used

| Proposed address | Suggested use | Setup decision |
| --- | --- | --- |
| `laura@chartingpoint.com` | Outreach and inquiry ownership | Working user mailbox if Laura needs a separate ChartingPoint account. |
| `brian@chartingpoint.com` | Commercial conversations | Working user mailbox when Brian needs independent access. |
| `thomas@chartingpoint.com` | Practice and clinical discussions | Add when required for his role. |
| `hello@chartingpoint.com` | Public business inquiries | Alias to Laura if she alone handles it; a group or delegated inbox if several people handle it. |

These are proposals, not working addresses. An alias routes to an existing user's inbox and is not a separate account or sign-in. A group can deliver to several members; a Collaborative Inbox can support assignment and follow-up. Decide who owns each inquiry so two people do not reply independently. Do not buy separate user accounts solely to create several public-facing addresses. [Aliases](https://knowledge.workspace.google.com/admin/users/add-or-delete-an-alternate-email-address-email-alias) · [Shared access options](https://knowledge.workspace.google.com/admin/users/overview-add-additional-email-addresses-for-users) · [Google Groups](https://knowledge.workspace.google.com/admin/groups/create-a-group-in-your-organization)

For a separate company, decide deliberately whether ChartingPoint gets its own Workspace organization or uses an existing organization's administration. Branding alone does not determine data ownership or administrator access.

## Set up the inquiry form

**Suggested title:** Discuss your practice with ChartingPoint.

**Intro:** “Tell us a little about your practice and what you would like to improve. Please describe the operational challenge without including patient information.”

Keep the initial form short:

1. Name and role, required.
2. Practice name, required.
3. Work email, required, entered by the respondent.
4. What would you like to improve?, required, short paragraph.
5. Current EHR or other relevant software, optional.
6. Practice website and preferred contact number, optional.

**Confirmation:** “Thank you. Your inquiry has been received. The ChartingPoint team will review it and follow up using the contact details you provided.”

Create it under a designated company-controlled user account and give the backup owner appropriate editor access. An email alias cannot own the form. Link responses to a Sheet with access limited to the people handling inquiries.

Publish the form, allow the intended public responder audience, and copy the **responder link**, not the edit link. Leave “Limit to 1 response” off for a public inquiry form because enabling it requires a Google sign-in. Use a normal work-email question, avoid file uploads, and test in a signed-out browser before launch. Keep response summaries private. [Publishing and responder access](https://support.google.com/docs/answer/2839588)

In the form's Responses tab, enable “Get email notifications for new responses” for the account monitoring inquiries. Test delivery with a sample submission. Native notifications do not establish a custom `hello@` routing workflow; configure that separately if needed. Avoid promising an automated customer reply until one is actually connected and tested. [Response notifications](https://support.google.com/docs/answer/139706)

## Connect the website

1. Add the final responder URL to the site's configuration and test every inquiry button.
2. Confirm the GitHub account, repository, branch and Pages publishing source.
3. Check GitHub Pages' fit for this commercial service website. GitHub describes Pages as static project hosting and restricts using it to run an online business or primarily facilitate commercial transactions or commercial SaaS. Ask GitHub Support if this site's intended use is uncertain. Keep the code portable if a different host is chosen. [Pages terms](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages)
4. Verify domain ownership in GitHub, add `chartingpoint.com` in the repository's Pages settings, then configure the matching GoDaddy DNS records. Set up the apex and `www` variant using GitHub's current values; do not guess the account hostname or alter unrelated email records. [Custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
5. Enable HTTPS when the certificate is ready. Test the apex, `www`, mobile layout and inquiry link. [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Activate and test email

After provider and account approval, verify domain ownership using the provider's unique DNS value, create the users, and configure the provider's MX records. For Google Workspace, activate Gmail in the Admin console after MX setup. Use the actual account's setup instructions. [Domain verification](https://knowledge.workspace.google.com/admin/domains/verify-your-domain-with-a-txt-record) · [MX setup](https://knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace)

Configure SPF for all legitimate sending services, enable DKIM, and establish DMARC with reporting. Inspect existing records first and avoid duplicate SPF policies. Test incoming mail, outgoing mail, replies from aliases and authentication before beginning outreach. [Sender authentication](https://support.google.com/mail/answer/81126) · [SPF setup](https://knowledge.workspace.google.com/admin/security/set-up-spf) · [SPF troubleshooting](https://knowledge.workspace.google.com/admin/security/troubleshoot-spf-issues)

**Remaining inputs:** Google Form responder link; confirmed email provider and initial users; owner of `hello@`; GitHub repository; approval to publish and configure DNS when the site is ready.
