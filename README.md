# firebase-mail-template

Sends HTML emails rendered with Twig templates through any SMTP server (nodemailer), with a config meant for
Firebase Cloud Functions (parameters and secrets as environment variables).

Needs Node 22.23 or later. Cloud Functions block outgoing connections on port 25: use 465 or 587.

```ts
import { sendMail } from 'firebase-mail-template';

const { html, info } = await sendMail(
    {
        to: 'Ana <ana@example.com>',
        subject: 'New notice',
        text: 'Plain text version',
        data: { title: 'New notice', description: 'Hello<br>world' }
    },
    {
        mail: { host: 'smtp.example.com', port: 465, email: 'notices@example.com', password: process.env.MAIL_PASSWORD },
        app: { name: 'My app', url: 'https://example.com', color: '#18163a' }
    }
);
```

`subject` and `text` get the app name (`New notice | My app`). `from` defaults to the app name with the SMTP account
and `to` to `admin.email`. Any other nodemailer message option (`cc`, `replyTo`, `attachments`...) is passed through.

## Config

The given config goes over the environment, which goes over the defaults. From the environment every key is read
as `<SECTION>_<KEY>`: `MAIL_HOST`, `MAIL_PORT`, `MAIL_SECURE`, `MAIL_EMAIL`, `MAIL_PASSWORD`, `APP_NAME`, `APP_URL`,
`APP_COLOR`, `COMPANY_NAME`...

| `mail.` key  | Default                    | Meaning                                                                    |
| ------------ | -------------------------- | -------------------------------------------------------------------------- |
| `host`       |                            | SMTP server                                                                |
| `port`       | `587`                      | 465 for implicit TLS, 587 for STARTTLS                                     |
| `secure`     | `true` on 465, else false  | TLS from the start; when false, STARTTLS is used                           |
| `requireTLS` | `true`                     | With `secure: false`, refuse to send if the server has no STARTTLS         |
| `tls`        |                            | Extra Node TLS options                                                     |
| `type`       |                            | Well-known nodemailer service (`gmail`, `outlook365`...) instead of `host` |
| `email`      |                            | SMTP user and sender address                                               |
| `password`   |                            | SMTP password                                                              |

The connection is always encrypted and the server certificate is checked. For a local test server only, turn that off
with `requireTLS: false` (no TLS) or `tls: { rejectUnauthorized: false }` (self-signed certificate).

`template.path` is relative to the package (`assets/templates`) or absolute, to use your own templates (it must hold
`<template.mail>/index.html.twig`).

## Upgrading from 1.x

- `sendMail` resolves to `{ html, info }` instead of the HTML.
- The certificate of the server is checked and the connection is never sent in clear text. `secure` now means implicit
  TLS (port 465); before, every connection was forced to implicit TLS without checking the certificate.
- The default `type` (`'SMPT'`) is gone; set `type` only for a well-known service.
- Config errors throw `MailConfigError` (an `Error`) instead of a plain object.
- `getConfig` no longer changes the shared defaults between calls.
- Node 22.23 or later (Twig 3, nodemailer 10).
