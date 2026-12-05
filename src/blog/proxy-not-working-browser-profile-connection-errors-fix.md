---
title: "Proxy Not Working in a Browser Profile? How to Diagnose and Fix Connection Errors"
description: Proxy not connecting in your browser profile? Decode common proxy errors, follow a step-by-step fix and test the proxy outside the browser with curl.
seoTitle: Proxy Not Working in a Browser Profile? Fix Errors
author: Oscar Odero
date: 2026-12-05
---
You add a proxy to a profile, press connect and get an error page, a timeout or a spinning tab. The cause can hide in several places: the details you typed, the proxy server, your network or another program on your PC. This guide shows how to read the error, work through the checks in order and test the proxy outside the browser to see which side is at fault.

## Why is my proxy not working? The short answer

**A proxy usually fails because of wrong details, a proxy that is down or refusing you, something on your network blocking it, or a conflicting setting on your PC.** Start with the cheapest check, the details you entered, and move toward the most involved, testing from outside the browser. Each step below rules one cause in or out.

## What the error message tells you

| Message or symptom | What it usually means | First thing to check |
|---|---|---|
| `ERR_PROXY_CONNECTION_FAILED` (Chrome, Edge) | The browser could not reach the proxy at all | Host, port, and whether the proxy is online |
| `ERR_TUNNEL_CONNECTION_FAILED` (Chrome, Edge) | The proxy answered but refused to open an HTTPS tunnel | Proxy type, login and plan status |
| "The proxy server is refusing connections" (Firefox) | Firefox reached the proxy and was refused | Settings, then the proxy's status |
| 407 Proxy Authentication Required | The proxy wants a login you did not send correctly | See [proxy authentication](/blog/proxy-authentication-password-vs-ip-whitelisting) |
| Long wait, then a timeout | Traffic is being dropped or the proxy is overloaded | Firewall, network, another proxy |
| The proxy connects but the IP is yours | The proxy is not applied to this profile | Our [proxy review checklist](/blog/proxy-controls-for-separate-sessions-review-checklist) |

Geonode's [error guide](https://geonode.com/troubleshooting/err-tunnel-connection-failed) explains the Chromium distinction: the tunnel error means the browser reached the proxy and the proxy refused, while the connection error means the proxy could not be reached. Firefox's wording comes from a [Mozilla support thread](https://support.mozilla.org/en-US/questions/1034954), which advises checking the proxy settings and confirming the proxy server is working.

## Step by step: fix a proxy that will not connect

1. **Recheck every detail.** Compare the type, host, port, username and password with your provider's dashboard. Copy and paste instead of typing, and watch for stray spaces.
2. **Match the type to the port.** A SOCKS5 port entered as HTTP, or the reverse, will not connect. See [HTTP vs SOCKS5 proxies](/blog/http-vs-socks5-proxy-browser-profiles).
3. **Confirm your plan and access method.** Check that the plan has not expired and traffic is not used up. If the proxy uses an allowed-IP list, your public IP may have changed, as explained in our [authentication guide](/blog/proxy-authentication-password-vs-ip-whitelisting).
4. **Turn off other proxy layers.** A VPN, a system proxy or a proxy extension can conflict with the profile's proxy. Disable them and retest.
5. **Try another network.** A firewall, antivirus tool or workplace network may block the proxy port. A phone hotspot is a quick way to check.
6. **Test outside the browser** with curl, below.
7. **Ask your provider.** If curl fails too and your details are right, the problem is on the proxy side. Ask for a replacement address.

## Test the proxy outside the browser with curl

Curl takes the browser and the profile out of the picture. The curl documentation shows the pattern: `-x` sets the proxy and `-U` sets the username and password. Run these in a Windows terminal, with your own details:

```
curl -x http://HOST:PORT -U USER:PASS https://example.com
curl -x socks5h://HOST:PORT -U USER:PASS https://example.com
```

Use the first for HTTP or HTTPS proxies and the second for SOCKS5. The curl guide to [SOCKS proxies](https://everything.curl.dev/usingcurl/proxies/socks) explains that `socks5h` lets the proxy resolve the website name, while plain `socks5` resolves it locally. If your password contains special characters such as `@`, curl's [proxy documentation](https://sources.debian.org/src/curl/8.19.0-1/docs/cmdline-opts/proxy.md) says to write them URL-encoded, for example `%40`. Keep credentials out of screenshots and shared chats.

How to read the result:

- **Curl works, the profile fails.** The proxy is fine. Recheck the profile's type, host, port and login.
- **Curl fails too.** The proxy or your network is the cause. Return to steps 3 to 5, then step 7.

## When the proxy connects but problems remain

A passing connection does not prove the profile is clean. Check three more things:

- **The visible IP.** Open an IP lookup inside the profile and confirm it shows the proxy's address.
- **Lookups.** A proxy can work while DNS lookups leave another way. See our [DNS leak test guide](/blog/dns-leak-browser-profile-proxy-test-fix).
- **Site challenges.** If pages load but a site keeps challenging you, the address may have a poor history. See [how to check proxy IP reputation](/blog/proxy-ip-reputation-check-flagged-blacklisted).

## A proxy troubleshooting checklist

- Details copied exactly from the provider's dashboard
- Proxy type matches the port
- Plan active, traffic remaining, access method current
- No VPN or second proxy running
- Tested on a second network
- Tested with curl
- Retested inside the profile after every change

Change one thing at a time. If you change three settings together, you will not know which one fixed it.

## How VertexStealth fits in

[VertexStealth](/) lets you set a separate proxy for each profile and run a connection test before you launch it. When the test fails, work through the steps above, fix one detail, and run the test again. A passing test only shows the proxy answers, so confirm the visible IP and run the checks on our [fingerprint testing guide](/blog/how-to-check-your-browser-fingerprint). See the [multi-profile management page](/multi-profile-management) and the [features list](/features). No setup guarantees how a website will treat a session.

## Frequently asked questions

### Why does my proxy say connection failed?

The browser could not reach the proxy. The usual causes are a wrong host or port, a proxy that is offline, an expired plan or a firewall blocking the port.

### What does ERR_TUNNEL_CONNECTION_FAILED mean?

In Chrome and Edge it means the proxy was reached but refused to open an HTTPS tunnel. Check the proxy type, login and plan status.

### Why does my proxy work in curl but not in the profile?

Then the proxy and network are fine, and the profile settings are wrong. Recheck type, host, port and credentials, and look for a conflicting extension or system proxy.

### Can a firewall or antivirus block a proxy?

Yes. They can block the proxy's port or inspect the traffic. Testing on another network is the quickest way to find out.

## Use proxies responsibly

Proxies and separate profiles are tools for organizing legitimate work. Follow each platform's terms and our [acceptable use policy](/acceptable-use).

Ready to set up your profiles? Visit the [VertexStealth homepage](/) or see [how it works](/how-it-works).

## Sources and further reading

- [How to fix ERR_TUNNEL_CONNECTION_FAILED](https://geonode.com/troubleshooting/err-tunnel-connection-failed), Geonode.
- [The proxy server is refusing connections](https://support.mozilla.org/en-US/questions/1034954), Mozilla Support.
- [SOCKS proxy](https://everything.curl.dev/usingcurl/proxies/socks), Everything curl.
- [curl proxy option](https://sources.debian.org/src/curl/8.19.0-1/docs/cmdline-opts/proxy.md), curl documentation.
- [-U, --proxy-user](https://daniel.haxx.se/blog/?p=13038), curl option of the week, Daniel Stenberg.
