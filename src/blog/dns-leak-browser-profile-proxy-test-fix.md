---
title: "DNS Leak Test for Browser Profiles: How to Check, Read the Results and Fix Leaks"
description: Run a DNS leak test inside a browser profile with a proxy, read BrowserLeaks-style results, learn why DNS leaks happen and follow the steps to fix them.
seoTitle: DNS Leak Test in Browser Profiles: Check, Read and Fix
author: Oscar Odero
date: 2026-11-27
updated: 2026-12-05
---
You can set up a proxy, confirm the new IP address and still have part of your traffic take a different path. That gap is called a DNS leak. It is easy to miss because pages load normally and the IP check looks right. This guide explains what a DNS leak is, how to run a DNS leak test inside a browser profile, how to read the results and how to fix a leak.

## What is a DNS leak? The short answer

**A DNS leak happens when your browser looks up website names through your own internet provider's resolver instead of through the proxy you chose.** The pages may travel through the proxy, but the lookup that comes first goes out on your regular connection, so your real network sees which sites you ask for.

Cloudflare's explainer on [what DNS is](https://www.cloudflare.com/learning/dns/what-is-dns/) describes DNS as the system that translates domain names into IP addresses, using servers called resolvers. It also notes that a home router is typically set up to send these queries to your internet provider's resolver.

## Where does a browser get its DNS from?

A browser must look up a name before it can connect. By default it asks the operating system, which uses the network's resolver. If Secure DNS (DNS over HTTPS) is on, the browser can send lookups to a provider it is set to use instead. With a proxy, the lookup may happen at the proxy or on your own computer, depending on the proxy type and settings. That last detail is where leaks come from.

## Why a DNS leak matters for browser profiles

- **A location mismatch.** The IP address points to the proxy's country, while the resolver belongs to your home provider elsewhere.
- **Visible lookups.** Your provider's resolver can see the domain names you request, even when page traffic goes through the proxy.

A leak ties a profile back to your own network, which is what a per-profile proxy is meant to prevent.

## How DNS leaks happen with proxies

1. **Lookups done locally.** With some setups the browser resolves the name itself and sends only the IP address through the proxy.
2. **A SOCKS setting that is off.** Mozilla's [proxy policy documentation](https://firefox-admin-docs.mozilla.org/reference/policies/proxy/) says Firefox sends lookups through SOCKS v5 by default and offers an option that controls this. Check it instead of assuming.
3. **Secure DNS settings.** DNS over HTTPS can point lookups at a public resolver you did not pick.
4. **Add-ons and system proxies.** Extensions, operating system proxy settings and VPN software can change where lookups go.

Which proxy type you use matters too. See [HTTP vs SOCKS5 proxies for browser profiles](/blog/http-vs-socks5-proxy-browser-profiles).

## How to run a DNS leak test in a browser profile

Run the test inside the exact profile you plan to use, with its proxy switched on:

1. Open the profile and confirm the proxy connects.
2. Note the visible IP address, its country and its network owner.
3. Open a DNS leak test page, such as the [BrowserLeaks DNS test](https://browserleaks.com/dns). These pages trigger lookups for random names and list the resolvers that handled them.
4. Record each resolver's IP address, network owner and country.
5. Compare the list with your proxy details using the next section.
6. Test again after any proxy or browser setting change.

## How to read DNS leak test results

BrowserLeaks lists each resolver it detected with details such as its IP address, ISP and country. Compare the owner of every resolver with the network that should be handling your lookups.

| Resolver shown | What it usually means | What to do |
|---|---|---|
| Your home internet provider | The lookup bypassed the proxy | Treat it as a leak and fix it |
| The proxy provider or a network near it | Lookups follow the proxy | Expected result |
| A public resolver you did not choose | Secure DNS or a system setting is overriding the path | Review the secure DNS setting |

Three cautions help avoid false alarms. The WhatIsMyIP [DNS leak test guide](https://www.whatismyip.com/dns-leak-test/) points out that seeing several resolvers is not automatically a leak, because large DNS services run pools of resolvers. It also says the reported country comes from the network's registration and does not reliably show physical location. And a DNS test does not check your public IP or WebRTC, which need their own tests.

## How to fix a DNS leak

- **Use a proxy type that carries the host name,** so the proxy performs the lookup, and confirm with a test.
- **Turn on proxy DNS where the browser offers it.** In Firefox, enable the option that proxies DNS lookups for SOCKS.
- **Review secure DNS.** Check whether DNS over HTTPS is on and which provider it uses.
- **Remove conflicting layers** such as extensions, system proxies and VPN apps you do not need.
- **Retest.** A fix only counts once the test shows the expected resolver.

## A DNS leak review checklist

- Run a DNS leak test in every profile before first use
- Record the resolver owner and country next to the proxy details
- Retest after proxy changes, browser updates and new extensions
- Pair it with a [WebRTC leak check](/blog/webrtc-privacy-leak-protection-checklist) and a [fingerprint test](/blog/how-to-check-your-browser-fingerprint)

The most common mistakes are trusting the IP check alone, testing in a different browser than the profile and never retesting after an update.

## How VertexStealth fits in

[VertexStealth](/) gives each profile its own proxy and a connection test, and you can confirm the result with live checks inside the profile. Where lookups go still depends on the proxy type and browser settings, so test every profile you rely on. See the [multi-profile management page](/multi-profile-management), the [features list](/features) and our [proxy review checklist](/blog/proxy-controls-for-separate-sessions-review-checklist). No setup guarantees how a website will treat a session.

## Frequently asked questions

### What is a DNS leak in simple terms?

It is when your browser asks your own internet provider's resolver to look up website names while page traffic goes through a proxy.

### Is seeing several DNS servers in a leak test a leak?

Not by itself. Large DNS services use many resolvers. What matters is whether the owner is the network you intended.

### Does a proxy stop DNS leaks automatically?

Not always. It depends on the proxy type, the browser settings and whether lookups are sent to the proxy.

### Does DNS over HTTPS fix a DNS leak?

It encrypts lookups, but it can also send them to a resolver you did not intend. Check which provider the browser uses.

## Use profiles responsibly

Separate profiles are tools for organizing legitimate work. Follow each platform's terms and our [acceptable use policy](/acceptable-use).

Ready to set up your profiles? Visit the [VertexStealth homepage](/) or see [how it works](/how-it-works).

## Sources and further reading

- [What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/), Cloudflare Learning Center.
- [Proxy policy](https://firefox-admin-docs.mozilla.org/reference/policies/proxy/), Firefox enterprise policy documentation, Mozilla.
- [DNS leak test guide](https://www.whatismyip.com/dns-leak-test/), WhatIsMyIP.
- [BrowserLeaks](https://browserleaks.com/), BrowserLeaks.
