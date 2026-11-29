import assert from 'node:assert/strict';
import { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import { SMTPServer, SMTPServerOptions } from 'smtp-server';

import { getConfig, getEnvConfig, getTransportOptions, MailConfigError, sendMail } from '../lib';

const mail = { host: 'smtp.example.com', email: 'from@example.com', password: 'secret' };

describe('getConfig', () => {
    it('does not keep the config of an earlier call', () => {
        assert.equal(getConfig({ mail, app: { name: 'First' } }, {}).app.name, 'First');
        const second = getConfig({}, {});
        assert.equal(second.mail.host, null);
        assert.equal(second.app.name, 'MyApp');
    });

    it('puts the given config over the environment and the defaults', () => {
        const config = getConfig({ mail: { ...mail, port: 2525 } }, { MAIL_PORT: '465', APP_NAME: 'Env' });
        assert.equal(config.mail.port, 2525);
        assert.equal(config.app.name, 'Env');
        assert.equal(config.template.path, 'assets/templates');
    });
});

describe('getEnvConfig', () => {
    it('reads flat variables with their types', () => {
        const config = getEnvConfig({
            MAIL_HOST: 'smtp.example.com',
            MAIL_PORT: '465',
            MAIL_SECURE: 'TRUE',
            MAIL_REQUIRETLS: 'false',
            APP_URL: 'https://example.com',
            APP_SOCIAL: 'ignored'
        });
        assert.deepEqual(config, {
            mail: { host: 'smtp.example.com', port: 465, secure: true, requireTLS: false },
            app: { url: 'https://example.com' }
        });
    });
});

describe('getTransportOptions', () => {
    it('uses implicit TLS on port 465', () => {
        const options = getTransportOptions({ mail: { ...mail, port: 465 } });
        assert.equal(options.secure, true);
        assert.equal(options.requireTLS, false);
        assert.equal(options.tls, undefined);
    });

    it('requires STARTTLS on port 587', () => {
        const options = getTransportOptions({ mail });
        assert.equal(options.port, 587);
        assert.equal(options.secure, false);
        assert.equal(options.requireTLS, true);
    });

    it('fails without host, email or password', () => {
        assert.throws(() => getTransportOptions({ mail: { ...mail, password: '' } }), MailConfigError);
    });
});

describe('sendMail', () => {
    const received: { from: string; to: string[]; raw: string }[] = [];
    const servers: SMTPServer[] = [];

    const start = (options: SMTPServerOptions): Promise<number> => {
        const server = new SMTPServer({
            authOptional: true,
            onAuth: (auth, session, callback) => callback(null, { user: auth.username }),
            onData: (stream, session, callback) => {
                let raw = '';
                stream.on('data', (chunk) => (raw += chunk));
                stream.on('end', () => {
                    received.push({
                        from: session.envelope.mailFrom ? session.envelope.mailFrom.address : '',
                        to: session.envelope.rcptTo.map((item) => item.address),
                        raw
                    });
                    callback();
                });
            },
            ...options
        });
        servers.push(server);
        return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve((server.server.address() as AddressInfo).port)));
    };

    let starttls: number;
    let implicit: number;
    let plain: number;
    before(async () => {
        // smtp-server offers STARTTLS (or implicit TLS) with its own self-signed certificate.
        starttls = await start({});
        implicit = await start({ secure: true });
        plain = await start({ disabledCommands: ['STARTTLS'], allowInsecureAuth: true });
    });
    after(() => servers.forEach((server) => server.close()));

    const config = (port: number, extra: object = {}) => ({
        mail: { ...mail, host: '127.0.0.1', port, ...extra },
        app: { name: 'Falla' }
    });

    it('renders the template and sends it over STARTTLS', async () => {
        const result = await sendMail(
            { to: 'Ana <ana@example.com>', subject: 'Aviso', text: 'Hola', data: { title: 'Aviso', description: 'Hola' } },
            config(starttls, { tls: { rejectUnauthorized: false } })
        );
        assert.deepEqual(result.info.accepted, ['ana@example.com']);
        assert.match(result.html, /Aviso/);
        const email = received.at(-1);
        assert.equal(email.from, 'from@example.com');
        assert.match(email.raw, /^Subject: Aviso \| Falla$/m);
        assert.match(email.raw, /^From: Falla <from@example.com>$/m);
    });

    it('sends over implicit TLS when secure', async () => {
        const result = await sendMail(
            { to: 'ana@example.com', subject: 'Aviso' },
            config(implicit, { secure: true, tls: { rejectUnauthorized: false } })
        );
        assert.deepEqual(result.info.accepted, ['ana@example.com']);
    });

    it('checks the certificate of the server', async () => {
        await assert.rejects(sendMail({ to: 'ana@example.com', subject: 'Aviso' }, config(starttls)), /certificate/i);
    });

    it('does not send without TLS unless requireTLS is turned off', async () => {
        await assert.rejects(sendMail({ to: 'ana@example.com', subject: 'Aviso' }, config(plain)), /STARTTLS/i);
        const result = await sendMail(
            { to: 'ana@example.com', subject: 'Aviso' },
            config(plain, { requireTLS: false })
        );
        assert.deepEqual(result.info.accepted, ['ana@example.com']);
    });
});
