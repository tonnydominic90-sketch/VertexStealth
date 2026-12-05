---
title: "What Is a User Agent String? How to Check Yours and Understand Client Hints"
description: What is a user agent? Check yours in Chrome, Edge and Firefox, learn to read the string, understand Client Hints and keep browser profiles consistent.
seoTitle: What Is a User Agent? Check Yours and Read the String
author: Oscar Odero
date: 2026-11-25
updated: 2026-12-04
---
Every request your browser sends starts with a short line of text that says who is asking. That line is the user agent. It looks cryptic, yet it shapes how sites serve pages and it is one of the first details a browser profile has to get right. This guide explains what a user agent is, how to find yours in seconds, how to read it in Chrome, Edge and Firefox, and what Client Hints add.

## What is a user agent? The short answer

**A user agent is the software making a web request, and the user agent string is the line of text it sends to describe itself, including the browser, its version and the operating system.** Browsers send it in the HTTP `User-Agent` request header, and scripts can read the same value with `navigator.userAgent`.

MDN describes the [User-Agent header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/User-Agent) as a characteristic string that lets servers and network peers identify the application, operating system, vendor or version behind a request.

## What is my user agent? Check it in 30 seconds

Check it inside the exact browser or profile you plan to use:

1. Open that browser or profile.
2. Press F12 to open developer tools and select the Console.
3. Type `navigator.userAgent` and press Enter. The line that appears is your user agent string.
4. In Chrome or Edge, also type `navigator.userAgentData` to see the brands, platform and mobile flag that Client Hints expose. Firefox does not provide this object.
5. Open the Network tab, select any request and read the `User-Agent` and `Sec-CH-UA` request headers. They should agree with the console values.

A test page shows the same string, but the console reports what that profile actually sends. For a wider test, see our guide to [checking your browser fingerprint](/blog/how-to-check-your-browser-fingerprint).

## What does a user agent string tell a website?

A site can read five things from it:

- The browser name, such as Firefox, Chrome or Edge
- The browser version
- The rendering engine, such as Gecko or Blink
- The operating system, such as Windows
- Whether the device is mobile, shown by the word `Mobile`

Sites use this to serve the right layout and filter automated traffic. It is also one input to [browser fingerprinting](/blog/what-is-browser-fingerprinting).

## What a user agent string looks like

Most strings start with `Mozilla/5.0`. MDN notes this is a historical compatibility token that almost every browser still sends, so it tells you nothing on its own. The useful parts come after it. Version numbers below are examples and will differ.

| Browser | Typical pattern | What it reveals |
|---|---|---|
| Firefox | `Mozilla/5.0 (platform; rv:version) Gecko/20100101 Firefox/version` | Operating system, Gecko engine, Firefox version |
| Chrome on Windows | `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36` | Windows, 64-bit, Chrome major version |
| Edge on Windows | The Chrome string above, plus `Edg/143.0.0.0` at the end | Chromium engine, Edge version |

Microsoft's [Edge user agent documentation](https://learn.microsoft.com/microsoft-edge/web-platform/user-agent-string) explains that Edge uses the Chromium format with an added `Edg` token on desktop.

## Why user agent strings are being reduced

The string reveals enough detail to help identify a browser, so supporting browsers now send a reduced version of it. Chrome shows its major version and writes the minor numbers as zeros, which is why you see `143.0.0.0`. See MDN's guide to [user-agent reduction](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/User-agent_reduction).

## Client Hints in Chrome, Edge and Firefox

Sites that need more detail use [Client Hints](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Client_hints). The server sends an `Accept-CH` header, and the browser can reply with `Sec-CH-UA` headers. Google's [web.dev guide](https://web.dev/migrate-to-ua-ch/) lists the default set: `Sec-CH-UA` for the browser and major version, `Sec-CH-UA-Mobile` for the mobile flag and `Sec-CH-UA-Platform` for the operating system.

Support differs by browser:

- **Chrome and Edge** send User-Agent Client Hints and offer `navigator.userAgentData`.
- **Firefox** is listed as not supported on web.dev, and Mozilla's bug tracker records that it does not send the `Sec-CH-UA` header. A Firefox profile has only the classic string.

Support can change, so confirm in your own browser. The point is that a Chromium profile must agree in both places, and a Firefox profile should not show Chromium hints.

## Why the user agent must agree with the rest of the profile

A website can compare the user agent with other values your browser reports, and disagreement is easy to spot.

| The user agent says | The rest of the profile shows | Why it is a problem |
|---|---|---|
| Firefox | Chromium-only features and Client Hints | The claimed browser and the real engine differ |
| Mobile phone | A wide desktop screen | The device type is contradicted |

## Should you change your user agent?

**Usually not, unless you have a clear reason.** The default string from the browser you run already matches its engine, platform and features. Changing only the text, for example with a simple extension, edits one header while the other signals stay the same, and that creates the mismatches above.

If you do need a different identity, change the user agent, platform, Client Hints, language and screen size together, then test. Our guide to [running multiple accounts separately](/blog/run-multiple-accounts-separately-guide) shows where this fits, and the [proxy review checklist](/blog/proxy-controls-for-separate-sessions-review-checklist) covers the network side.

## A user agent consistency checklist

- Record the user agent and platform for every profile
- Confirm the browser name and version match the browser the profile launches
- Check that Client Hints agree with the string in Chrome-based profiles
- Retest after every update or settings change

## How VertexStealth handles user agents

[VertexStealth](/antidetect-browser) launches your installed Chrome or Firefox in a separate profile folder and lets you configure the user agent, platform, Client Hints and language for each profile, with Windows and mobile presets as a coherent start. See the [multi-profile management page](/multi-profile-management) and the [features list](/features). No setup guarantees how a website will treat a session, so test every profile.

## Frequently asked questions

### What is my user agent?

Open the console in your browser and type `navigator.userAgent`. The text it returns is your user agent string.

### What does a user agent string tell a website?

The browser, its version, the engine, the operating system and whether the device is mobile.

### Does Firefox support Client Hints?

Not the User-Agent Client Hints that Chrome and Edge send, according to web.dev and Mozilla's bug tracker. Firefox sends only the classic string.

### Why does my Chrome version end in .0.0.0?

Chrome reduces the minor version numbers in the string for privacy. Only the major version is shown in full.

## Use profiles responsibly

Separate profiles are tools for organizing legitimate work. Follow each platform's terms and our [acceptable use policy](/acceptable-use).

Ready to set up your profiles? Visit the [VertexStealth homepage](/) or see [how it works](/how-it-works).

## Sources and further reading

- [User-Agent header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/User-Agent), MDN Web Docs.
- [User-agent reduction](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/User-agent_reduction), MDN Web Docs.
- [Client hints](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Client_hints), MDN Web Docs.
- [Migrate to User-Agent Client Hints](https://web.dev/migrate-to-ua-ch/), web.dev.
- [Microsoft Edge user agent string](https://learn.microsoft.com/microsoft-edge/web-platform/user-agent-string), Microsoft Learn.
- [Firefox does not send the sec-ch-ua header](https://bugzilla.mozilla.org/show_bug.cgi?id=1973894), Mozilla Bugzilla.
