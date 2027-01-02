# PiyAPI Privacy Policy

**Effective date:** 2 January 2027

This policy explains what PiyAPI collects, why, who else handles it, how long we keep it, and what you can do about
it. PiyAPI is made by Negentro, a brand of Inforavium Technologies Private Limited, India (CIN U63119BR2026PTC087077; "we", "us").
Our address is in section 12.

It covers:

- the PiyAPI API (`api.piyapi.cloud`) and dashboard (`piyapi.cloud`);
- the hosted MCP server (`mcp.piyapi.cloud`), also when you use it from Claude, ChatGPT or another assistant;
- our SDKs and integrations when they talk to our servers;
- our websites `negentro.tech` and `docs.negentro.tech`.

## 1. The short version

- PiyAPI stores the memories you, or apps you connect, ask it to save, and finds them again when asked.
- We do not sell personal data, show ads, or train AI models on your content.
- You can see, edit, export and delete your memories, disconnect apps, and delete your account.
- Your data is stored in Mumbai, India.
- PiyAPI sends your data to an AI model provider only if you add your own key for one (section 5).

## 2. What we collect

**Account information.** Your name, email address and password (stored only as an Argon2 hash). If you sign in with
Google, we receive your name, email address and Google account identifier. We also keep your plan, your settings,
and whether two-factor authentication is on. API keys are shown to you once and stored only as keyed hashes.

**Content you or your apps send us.** The memories you save: text, the metadata and tags attached to them, and files
or images you upload. From that content we make what search needs:

- search vectors (embeddings), computed on our own servers;
- extracted facts and dates;
- links between related memories;
- earlier versions of a memory you edit.

**Sources you connect.** If you connect a source such as Notion, Slack or GitHub, we read the content you choose
there and store it as memories. The access token for it is stored encrypted, and you can disconnect the source at any
time.

**Your own AI provider key.** If you add one, we store it encrypted and use it only for your requests.

**Apps you connect with sign-in (OAuth).** When you connect Claude, ChatGPT or another app, we keep:

- the app's name and address;
- the permissions you granted (read, save, delete);
- hashes of the access and refresh tokens we issue.

We never see your password for that app, and the app never receives a PiyAPI API key.

An app may also ask to know who you are. If you allow it on the permission page, we give the app your PiyAPI account
identifier, your email address and whether that address is confirmed. ChatGPT may ask for this. You can untick it.

**What Claude, ChatGPT and other assistants send us.** An assistant sends PiyAPI only what a tool call contains:

- a question or search words, when it looks something up;
- the text of a memory, when it saves one.

We do not receive your conversation history, and the connector does not read the assistant's own memory or your
files. Through these connectors PiyAPI writes no answers: the assistant reads the memories it asked for and answers
itself, and lookups return a limited set of the most relevant memories, not your whole account. When you connect by
signing in, PiyAPI refuses to save payment card numbers, government ID numbers and secrets it recognises. The assistant's own privacy policy
governs everything else in your conversation.

**Usage and security records.** For each request we record:

- the time, the route, the result and how long it took;
- the API key or app used;
- which memories were returned (their numbers, not their text).

For sign-ins, questions put to PiyAPI, new API keys and some deletions we also record your IP address and the browser
or program used. We keep an audit trail of changes to memories and settings. We use these records to run, secure and bill the
service.

**Payments.** Paid plans cannot be bought online yet, so we collect no payment details. Before the first payment we
will name the payment processor here. We will never store your card number ourselves.

**Our websites.** We use no advertising trackers.

- Our hosting providers record standard request logs (IP address, time, page).
- The pages load their fonts from Google, which sees your IP address when they do.
- The docs run on Mintlify, which keeps an anonymous visitor number in your browser for usage statistics.
- If you subscribe to our newsletter, we keep your email address until you ask us to remove it.
- If you book a call, the booking window is run by Calendly and receives what you type there.
- If you write to us, we keep your message to answer it.

The dashboard keeps you signed in with tokens in your browser's storage. Signing in with Google sets one cookie that
expires after 10 minutes. We set no cookies for tracking.

**What we ask you not to store.** Payment card numbers, government ID numbers, passwords, API keys and other secrets. Health information: PiyAPI is not HIPAA compliant and does not sign Business Associate
Agreements.

## 3. Why we use it

- **To provide the service:** store your memories, search them, and return them, or an answer built from them, to
  you and the apps you connect.
- **To keep it secure:** authenticate you, enforce rate limits, detect abuse, and investigate incidents.
- **To bill and support you:** plans, invoices and replies to your messages.
- **To tell you about the service:** account, security and billing emails. Product news only if you opt in.
- **To improve it:** aggregate measurements such as latency, error rates and usage counts. We do not read your
  memories to improve the product, and we do not train AI models on them.

The few people who run PiyAPI can technically reach stored data. They look at it only to fix a problem you report, to
protect the service, or when the law requires it.

Where the law requires a legal basis (for example the EU and UK GDPR):

| Use                               | Legal basis                          |
| --------------------------------- | ------------------------------------ |
| Providing the service             | Performance of our contract with you |
| Security and service measurements | Our legitimate interests             |
| Records we must keep              | Legal obligations                    |
| Optional emails                   | Your consent                         |

## 4. Apps built on PiyAPI

Developers build their own apps on PiyAPI and store their users' memories with it. For that data, the developer
decides what is collected and why, and we process it on their behalf. Their privacy policy applies, and requests about
it should go to them first. PiyAPI gives those developers tools to let their users see and remove what is remembered
about them.

## 5. Who else handles your data

We share personal data only with the service providers below, only for the purposes listed, under their data
protection terms.

| Provider            | What for                                                       | Data                                                                | Location             |
| ------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------- |
| Amazon Web Services | Servers, database, files, backups                              | Everything in section 2 that you store in PiyAPI                    | Mumbai, India        |
| Cloudflare          | Second backup copy; domain names; forwarding email you send us | Database copy, encrypted before it leaves our server; your messages | Asia-Pacific; global |
| Vercel              | Hosting the dashboard and `negentro.tech`                      | Request logs; at times, dashboard requests on their way to our API  | Global               |
| Mintlify            | Hosting the docs                                               | Request logs, anonymous visitor number                              | United States        |
| Brevo               | Account and security emails (main sender)                      | Your email address and the message                                  | European Union       |
| Resend              | Account and security emails (backup sender)                    | Your email address and the message                                  | Japan; United States |
| Microsoft (Outlook) | The mailbox that receives your messages to us                  | What you write to us                                                | Global               |
| Google              | Sign-in with Google, if you choose it; fonts on our pages      | What Google shares at sign-in; your IP address                      | Global               |
| Supabase            | Blog and newsletter list                                       | Your email address, if you subscribe                                | Tokyo, Japan         |
| Calendly            | Booking a call, if you choose it                               | What you type in the booking window                                 | United States        |

**AI model providers.** PiyAPI computes search on its own servers and has no AI model provider of its own. If you add
your own key for one (for example OpenAI, Anthropic or Google), the text a feature needs goes to that provider under your
agreement with them: for an answer, your question and the memories it is built from. Without a key, no outside AI
model sees your data.

We may also disclose data:

- when the law requires it;
- to protect the rights or safety of people;
- to a successor if the business is sold or merged, with notice to you.

## 6. Where your data is stored

Your account, memories and files are stored in Mumbai, India (AWS `ap-south-1`). An encrypted copy of the database is
kept with Cloudflare in the Asia-Pacific region. Some of the providers above are in other countries. Where the law
requires it, transfers use the safeguards the law allows, such as standard contractual clauses.

## 7. How long we keep it

| Data                                | How long                                                                                                                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Account information                 | While your account is open. Deleting your account erases your memories, files, keys and activity records at once; your sign-in record (email, name) is erased 90 days later                                    |
| Memories                            | Until you or your app delete them, or a time limit set by the developer of the app ends. Three kinds end by themselves unless pinned: `system` after 180 days, `ephemeral` after 30 days, `cache` after 7 days |
| Deleted memories                    | Hidden from search and answers at once and erased for good 30 days after deletion. Sooner through the API, when you ask us, or when you delete your account                                                    |
| Database backups                    | 7 days on the server, 14 days with Cloudflare, 30 days with AWS. The two copies made before the latest updates stay until newer ones replace them                                                              |
| Trail of changes                    | 7 days                                                                                                                                                                                                         |
| Request records                     | 90 days. The entries that count towards your plan's limits stay while your account is open                                                                                                                     |
| Security records                    | At least 1 year. Deleting your account removes your account number, IP address and browser details from them                                                                                                   |
| Dashboard sign-in                   | Ends when you sign out, or after 30 days without use                                                                                                                                                           |
| Apps connected with sign-in (OAuth) | Access tokens last 1 hour. Renewal tokens are replaced on every use. Access lasts while the app uses it and ends after 180 days without use, or at once when you disconnect the app. Expired tokens are deleted about a day later |
| Newsletter address                  | Until you ask us to remove it                                                                                                                                                                                  |

## 8. Your choices and rights

You can, at any time:

- see, edit and delete your memories in the dashboard, or through the API or a connected assistant;
- export all of your data (Dashboard → Settings → Data & account, or `GET /api/v1/export/all`);
- disconnect an app (Dashboard → API keys → Connected apps). Its tokens stop working at once;
- delete your account (Dashboard → Settings → Data & account).

Depending on where you live (for example India, the EU, the UK, Australia or California), you may also have the right to
ask us to:

- confirm what we hold about you, and give you a copy;
- correct or erase it;
- restrict or stop some uses of it;
- withdraw a consent you gave;
- in India, name another person who may use these rights if you die or can no longer act.

We will not treat you differently for using these rights. Write to privacy@piyapi.cloud. We answer within 30 days. If
you are not satisfied, write to our Grievance Officer (section 12). You can also complain to your data protection
authority.

## 9. Security

- Traffic is encrypted in transit (HTTPS).
- Disks, files and backups are encrypted at rest. The backup copy outside AWS is encrypted with our own key before it
  leaves our server.
- Passwords are stored only as Argon2 hashes, API keys and app tokens only as hashes.
- Keys and tokens for services you connect are encrypted once more by PiyAPI. The text of your memories is protected by
  the encrypted disk and by access control; it is not encrypted a second time inside the database.
- Each account's data is separated in the database by row-level security.
- Access to production is limited to the people who run the service.

No system is perfectly secure. If a breach affects your data, we will tell you, and the authorities, as the law requires.

## 10. Children

PiyAPI is for people aged 18 and over. We do not knowingly collect the data of children. If you believe a child has given
us personal data, write to us and we will delete it.

## 11. Changes to this policy

We will post changes here and update the effective date. If a change materially affects how we use your data, we will
email account holders before it takes effect.

## 12. Contact

Inforavium Technologies Private Limited (Negentro), CIN U63119BR2026PTC087077

- Registered office: Rafiganj, Aurangabad, Bihar 824125, India
- Privacy questions and requests: privacy@piyapi.cloud
- Grievance Officer: privacy@piyapi.cloud
- Everything else: support@piyapi.cloud
