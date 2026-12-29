![Alliance Business Suite](https://cdn.absuite.net/_content/FenixAlliance.ABS.Assets/images/branding/logo.png "Alliance Business Suite")

<p>
  <a href="https://www.npmjs.com/package/@fenixalliance/abs-api-client" target="_blank">
     <img alt="npm version" src="https://img.shields.io/npm/v/@fenixalliance/abs-api-client.svg" />
  </a>
  <a href="https://docs.absuite.net" target="_blank">
    <img alt="Documentation" src="https://img.shields.io/badge/Documentation-yes-brightgreen.svg" />
  </a>
  <a href="./LICENSE" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue.svg" />
  </a>
  <a href="https://twitter.com/fenixalliance" target="_blank">
    <img alt="Twitter: fenixalliance" src="https://img.shields.io/twitter/follow/fenixalliance.svg?style=social" />
  </a>
</p>

# @fenixalliance/abs-api-client: Getting started

Typed clients for every ABS REST API service (49 in 2.5), generated from the platform's OpenAPI documents with
@hey-api/openapi-ts. The package version follows the platform: 2.5.x targets ABS 2.5.

## What the package ships

- **TypeScript sources**, one folder per service: `clients/<service>/` contains `sdk.gen.ts` (one function per
  operation), `types.gen.ts` (request and response types) and `client.gen.ts` (that service's default client).
- There are no compiled `.d.ts` files and no `exports` map. The `main` bundle exports every service as a namespace, but
  it carries no types.
- **So a consumer needs a TypeScript-aware build:** a bundler (esbuild, Vite, webpack with a TS loader) or a TS runtime
  such as tsx. Plain `tsc` output run with `node` fails, because Node does not run `.ts` files inside `node_modules`.

## Install

```
npm install @fenixalliance/abs-api-client
```

TypeScript settings that work: `"moduleResolution": "bundler"` (recommended) or `"NodeNext"`, with `"skipLibCheck": true`.

## Authenticate and make a call

```ts
import { usersGetCurrentUser } from '@fenixalliance/abs-api-client/clients/usersService';
import { createClient, createConfig } from '@hey-api/client-fetch'; // installed with this package

const baseUrl = 'https://your-abs-instance';

// 1. Sign in: POST /login returns { accessToken, refreshToken }.
const login = await fetch(`${baseUrl}/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ Email: process.env.ABS_EMAIL, Password: process.env.ABS_PASSWORD }),
});
const { accessToken } = await login.json();

// 2. One configured client, shared by every service.
const client = createClient(createConfig({ baseUrl, headers: { Authorization: `Bearer ${accessToken}` } }));

// 3. Call any operation, passing the shared client.
const me = await usersGetCurrentUser({ client });
console.log(me.response.status, me.data);
```

Notes:
- **One client for every service.** Each service folder has its own default `client` (import it from
  `clients/<service>/client.gen`), so configuring one service's default does not configure the others. Create one client
  as above and pass `{ client }` to every call.
- **Tenant-scoped operations:** many take the tenant id as a path parameter, for example
  `{ client, path: { tenantId } }`. Each function's type names its exact parameters.
- **Machine-to-machine:** use an OAuth client-credentials token from `POST /api/v2/OAuth/Token` instead of `/login`.
- **Local development** with a self-signed certificate: trust the certificate (for example `NODE_EXTRA_CA_CERTS`).
  Never disable TLS verification outside a local test.

Verified on 2026-10-16 against 2.5.0 from npmjs: a clean folder, `npm install`, a bundle built with esbuild, `POST /login`
and then `GET /api/v2/Me` returning HTTP 200.

## Dictation (2.6.0)

`app/dictation.ts` turns microphone audio into text through the ABS speech-to-text API. It cuts the audio into clips of
at most 25 seconds, at a pause or at the limit, sends one clip at a time, and yields one `final` event per clip.

```ts
import { startDictation, NoticeKeys } from '@fenixalliance/abs-api-client/app/dictation';

const session = startDictation({
  baseUrl: 'https://your-abs-instance',
  tenantId,                                  // sent as the X-TenantId header
  getToken: async () => accessToken,         // called per request; never put in a URL
  confirmedNoticeVersion: userConfirmed,     // the notice version YOUR user confirmed, for example 'v1'
  source,                                    // AsyncIterable<Int16Array>: mono PCM16 frames
  sampleRate: 16000,                         // 16000 or 24000
  language: 'es-CO',                         // optional BCP 47 hint, at most 35 characters
  signal: controller.signal,                 // optional; aborting ends the session quietly
});

for await (const event of session) {
  if (event.kind === 'ready') showCloudIndicator(event.settings.processor);
  if (event.kind === 'final') appendToComposer(event.text);
  if (event.kind === 'error') handle(event.error.code);
}
```

What the helper does, and refuses to do:
- **It reads the workspace setting first** (`GET /api/v2/IntelligenceService/SpeechToText/Settings`). Audio is sent
  only when `processing` is `cloud`. `on_device`, an unknown value, a refusal or no answer ends the session with
  `dictation.forbidden_local`, and no audio leaves the device.
- **Your app shows the notice, not the helper.** Render the strings for the `NoticeKeys` (`dictation.notice.v1.*`) in
  your own UI, and pass the confirmed version as `confirmedNoticeVersion`. The helper never fills it in. When the
  server's `noticeVersion` is newer, or the server answers `428 dictation.notice_required`, the session ends with
  `dictation.notice_required`; show the notice again, then start a new session. The helper never retries it.
- **Retries:** `dictation.busy` is retried once after a short random wait. Every other refusal ends the session with a
  `DictationError` whose `code` is a fixed `dictation.*` value.
- **Privacy:** the helper never logs or stores audio, text or tokens, and its error messages never carry them. It
  returns text and never sends a message anywhere.
- Browser capture (a `MediaStream`) needs your own adapter to mono PCM16 frames; this release takes frames only.

### Live streaming (2.7.1)

Pass `transport: "stream"` to get words while the person speaks instead of one result per clip. The source must be
16 kHz. The session also yields `partial` and `formatted` events. Command mode is not offered yet:
`session.setMode` takes only `"dictation"` (the default), and any other value is ignored and sends nothing.

- The same settings check and notice rule run first. Then the helper asks the API for a single-use ticket and opens
  the stream socket the API names. It opens it only when the address is `wss:` on the same host and port as `baseUrl`.
  The ticket is never logged, stored or put in a URL.
- Audio goes out in frames of 20 ms to 32 KiB, never faster than 1.5 times real time.
- Every stream refusal ends the session with a fixed `dictation.*` code (`dictation.stream_refused`,
  `dictation.unpriced`, `dictation.busy`, `dictation.too_long`, `dictation.too_large` and the codes above). Only an
  unavailable provider or a dropped connection is retried, once, with a new ticket.
- Outside a browser, pass a WebSocket class as `WebSocket` (Node 22 has one built in).

# Welcome to the Alliance Business Suite Documentation!

Aiming to help organizations reach beyond expectations, the Alliance Business Suite is designed to augment businesses across industries worldwide through a low-code, and fully customizable business development platform.

At a very high level, the Alliance Business Suite is a set of powerful, extensible, multi-tenant applications built to enable businesses to jumpstart their digitalization process through powerful business applications built to cover the core processes of any given business.

The Alliance Business Suite provides customers with a Full-Stack, Low-Code, Modular, and Multi-Tenant Business Application Framework built on top of the [Alliance Business Platform](https://absuite.net/Suite/Platform). 

The Alliance Business Suite relies on [five major components](/Components.md) designed to separate different functionalities into layers; these components are:

- ## [Alliance Core Libraries](/Components/Alliance-Core-Libraries.md) (retired)

**The Alliance Core Libraries are retired.** They were the shared kernel and the single external dependency source for the suite, surfaced through a `FenixAlliance.ACL.Deps` base package. That package no longer exists, and `FenixAlliance.ACL.i18n` is the only ACL project left (nothing references it). The shared kernel is now `FenixAlliance.ABS.Sernel` plus the `FenixAlliance.ABS.*.SDK` projects, and third-party dependency versions are managed centrally in `Directory.Packages.props`.

For more information on the dependency tree, design overview, and external dependencies, please refer to [Advanced Topics](/Advanced.md).

- ## [Alliance Business Model](/Components/Alliance-Business-Model.md)

The Alliance Business Model is a declarative specification and definition of standard entities that represent commonly used concepts and activities across business and productivity applications and is being extended to observational and analytical data as well. ABM provides well-defined, modular, and extensible business entities such as Accounts, Business Units, cases, Contact, Leads, Opportunity, and Items (Products/Services) and interactions with vendors, workers, and customers, such as activities and service level agreements. that serve as the dynamic data layer for the entire Alliance Business Suite.

Anyone can build on and extend ABM definitions to capture additional business-specific scenarios.


- ## [Alliance Passport Service](/Components/Alliance-Passport-Service.md)

The Alliance Passport Service enables developers and non-developers alike 
The Alliance Passport Service is an Authentication/Authorization Engine designed to enable customers to easily configure and manage business identity scenarios by assigning (or connecting) a digital identity to their contacts, whether they are customers, employees, partners, guests, and more. 

It also provides common features for managing authentication, authorization, data protection, HTTPS enforcement, app secrets, XSRF/CSRF prevention, and CORS management. These security features allow you to build robust, yet secure Alliance Business Suite apps.

- ## [Alliance Business Platform](Components/Alliance-Business-Platform.md)

The Alliance Business Platform is a Modular API Framework. It leverages .NET 5.0 with the best of REST, SignalR, GraphQl y gRPCto transact with the Alliance Business Model Schema (AMB). The Alliance Business Platform is an open-source and cross-platform framework for integrating next-generation functionalities into your applications. It allows you to build spectacular single-page apps using .NET and C# with or without JavaScript. ABP apps can connect and transact to the data layer (The Alliance Business Modal Schema) using any language through standard requests through the various GrPC, HTTP, and GraphQL Endpoints. 

To capture additional business-specific scenarios, you can easily build on and extend The Alliance Business Platform through ASP.NET + Angular / React (And pretty much any Web Stack Framework).

- ## [Alliance Business Studio](/Components/Alliance-Business-Studio.md)

The Alliance Business Studio is the Graphical Administration Engine for the Alliance Business Suite. It allows users to manage their implementations, transact data through the Alliance Business Platform, generate and consume views, and reports, customize and extend the system, and much more.

You can build on top of, and extend The Alliance Business Studio to capture additional business-specific scenarios.

## How to build applications on top of the Alliance Business Suite?

Client and server code are written in C#, allowing users to extend the product with their code through Module libraries. It builds upon next-generation technologies such as Blazor, SignalR, Razor Pages, and MVC through .NET, an open-source and cross-platform framework for building web-mobile apps using C#, with or without the use of JavaScript.

The power of the Alliance Business Suite can be leveraged from small personal blogs, eCommerce platforms, and professional portfolios to the infrastructure of large corporations.

### User Guide
- [Documentation](https://docs.absuite.net)
- [Roadmap](https://dev.azure.com/fenixalliance/ABS.Docs/_workitems/recentlyupdated)

# Getting Started

- Install **[.NET 6 SDK (v6.0.*)](https://dotnet.microsoft.com/download/dotnet/6.0)**.

## For Business Use.

- Download or Clone the latest Alliance Business Suite release. Decompress the downloaded `.zip` on a folder on your PC, navigate to that folder and execute the `FenixAlliance.ABS.Web.exe` file. 

A console window will pop up, providing information about the initialization process. Open your server on the provided URL, go through the installation wizard, and start using the Alliance Business Suite. For more information about hosting your Alliance Business Suite instance, please refer to [Hosting your Alliance Business Suite.](/Fundamentals/Hosting.md)

## For Developer Users

- Install the latest edition (v16.8 or higher) of [Visual Studio 2019](https://visualstudio.microsoft.com/vs/) (Community, Professional, or Enterprise Editions) with the **ASP.NET and web development** workload enabled. Alliance Business Suite works with ALL editions of Visual Studio from Community to Enterprise. If you do not have a SQL Server installation available already and you wish to use LocalDB for development, you must also install the **.NET desktop development workload**.  

- Download a release or Clone the ABS. Portal repository to your local system using Git. Open the **FenixAlliance.ABS.Portal.sln** solution file and Build the solution. Make sure you specify FenixAlliance.ABS.Portal as the Startup Project and then Run the application.


**Installing an official release:**

- A detailed set of instructions for installing Alliance Business Suite on IIS is located here: [Installing Alliance Business Suite on IIS](https://absuite.net/blog/installing-abs-on-iis)
- Instructions for upgrading Alliance Business Suite are located here: [Upgrading Alliance Business Suite ](https://absuite.net/blog/upgrading-abs)

**Additional Instructions**

- If you have already installed a previous version of Alliance Business Suite and you wish to do a clean database install, simply point the DefaultConnection value in the ABS Portal Settings Manager to a fresh database record. This will trigger a re-install when you run the application which will execute the database installation scripts.
   
- Every ABS Repo ignores appsettings.json by default, so as long as you don't delete the directive from .gitignore, you're cleared to submit a pull request. 

**Video Series**

- If you are getting started with Alliance Business Suite, a [series of videos](https://www.youtube.com/playlist?list=PLGYfOT42OgSZdmYctCWeiRkPfGVQbCRWM) are available that explain how to install the product, interact with the user interface, and develop custom modules.

## Documentation
There is a separate [Documentation repository](https://dev.azure.com/fenixalliance/ABS.Docs), which contains various types of documentation for the Alliance Business Suite, including the C# API documentation for every class on every library. The contents of the repository are available at [https://docs.absuite.net](https://docs.absuite.net) as interactive documentation.

---

### Easy Install

The Easy Way: As a Docker Container.

``` PowerShell
docker pull FenixAlliance.ABS:latest
```

### Conventional Install

```PowerShell
git clone https://github.com/FenixAlliance/ABS.Bin
```
```PowerShell
cd ABS.Bin
```
```sh
./FenixAlliance.ABS.Web.exe
```
or
```sh
dotnet FenixAlliance.ABS.Web.dll
```

### Installing as an application dependency

- #### Add the Alliance Business Suite Nuget Feed.
``` PowerShell
dotnet nuget add source https://nuget.absuite.net/nuget -n absuite.net
```

- #### Add the NuGet packages

```sh
dotnet add package FenixAlliance.ABS.Hub --version latest
dotnet add package FenixAlliance.ABS.Assets --version latest
```

- #### Register Services and Configuration on .NET 5.0

```cs
using FenixAlliance.ABS.Hub.Extensions;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using System;

namespace FenixAlliance.ABS
{
    public class Startup
    {
        public IHostEnvironment Environment { get; set; }
        public IConfiguration Configuration { get; }

        // Constructor
        public Startup(IConfiguration Configuration, IHostEnvironment Environment)
        {
            this.Environment = Environment;
            this.Configuration = Configuration;
        }

        // This method gets called by the runtime. Use this method to add services to the container.
        public void ConfigureServices(IServiceCollection services)
        {
          services.AddAllianceBusinessSuite(Configuration, Environment);
        }

        // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
        public void Configure(IApplicationBuilder app)
        {
          app.UseAllianceBusinessSuite(Configuration, Environment);
        }
    }
}
```

- #### Register Services and Configuration on .NET 6.0

``` cs
using FenixAlliance.ABS.Hub.Extensions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAllianceBusinessSuite(builder.Configuration, builder.Environment);

var app = builder.Build();

app.UseAllianceBusinessSuite(builder.Configuration, builder.Environment);

app.Run();
```



# Release Announcements

[Alliance Business Suite v1.2](https://absuite.net/Blog/Posts/abs_v1.2)

# Example Screenshots

## ABS Studio Dashboard:

![image.png](/.attachments/image-8bae0adf-518b-4e17-adfe-05bdc9f31fc1.png)

## ABS Extensions:
The ABS is modular. Whether you need to add pages, products, or posts with no code at all (using the ABS Web Designer), modify the style or layout, or add your Types, Controllers, Pages, Views, Components, or Tag Helpers

![ABS Extensions](https://github.com/fenixalliance/abs.docs/blob/master/.attachments/YLVYb8WhDf.gif?raw=true "ABS Extensions")

## ABS Commander Terminal:
The ABS Commander Terminal is a Built-In functionality that allows users to execute commands against the ABP set of APIs.

![ABS Commander Terminal](https://github.com/fenixalliance/abs.docs/blob/master/.attachments/8Jbl76YPxD.gif?raw=true "ABS Commander Terminal")

## ABS WOPI Connector:

The ABS Workplace Module allows users to create, view, and edit Office files with Office for the web, right from their ABS Instances. It also allows users to manage files for pretty much every entity type.

![ABS WOPI Connector](https://github.com/fenixalliance/abs.docs/blob/master/.attachments/E9Or7BZKnX.gif?raw=true "ABS WOPI Connector")

## ACS Bot Maker:

The Alliance Conversational Services Bot Maker Platform is an ABS extension that allows users to create conversational flows using NLP and a graphical UI.

![ABS Bot Maker](https://github.com/fenixalliance/abs.docs/blob/master/.attachments/2id1XVYuYR.gif?raw=true "ABS Bot Maker")


# Versioning

Maintaining forward and backward compatibility is a key goal of the ABS. Therefore, the ABS now uses only additive versioning, which means any revision of the ABM following the "2.0" release will not:

* Introduce new mandatory attributes on previously published entities, or change an optional attribute to be mandatory
* Rename previously published attributes or entities
* Remove previously published attributes

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!<br />Feel free to check [issues page](https://github.com/FenixAlliance/ABM.Models/issues). You can also take a look at the [contributing guide](https://fenixalliance.com.co/technologies/opensource/codeofconduct).

1. [Issue Guidelines](https://github.com/fenixalliance/abs.portal/wiki/Issue-Guidelines)
1. [Report Security Vulnerabilities](https://fenixalliance.com.com/security)
1. [Pull Request Requirements](https://github.com/fenixalliance/ABS/wiki/Contribution-Guidelines)
1. [Translations](https://translate.fenixalliance.com.co)
1. [Chart of Accounts](https://charts.fenixalliance.com.co)

---


## Show your support

Give this project a ⭐️ if this project helped you!


## Author

👤 **Alliance Business Systems Inc.**

- Website: https://fenix-alliance.com
- Twitter: [@fenixalliance](https://twitter.com/fenixalliance)
- Github: [@fenixalliance](https://github.com/fenixalliance)
- LinkedIn: <a href="https://www.linkedin.com/company/FenixAlliance/" target="_blank">Alliance Business Systems on LinkedIn</a>

## Logo and Trademark

The brand name Alliance Business Suite and its logos are trademarks of Alliance Business Systems S.A.S in Colombia and Alliance Business Systems Inc in other countries ("Alliance Business Systems").

Alliance Business Systems owns and oversees the trademarks for the ABS name and logos. We have developed this trademark usage policy with the following goals in mind:

- We’d like to make it easy for anyone to use the ABS name or logo for community-oriented efforts that help spread and improve ABS.
- We’d like to make it clear how ABS-related businesses and projects can (and cannot) use the ABS name and logo.
- We’d like to make it hard for anyone to use the ABS name and logo to unfairly profit from, trick, or confuse people who are looking for official ABS resources.


## Licensing and Contributions

This package, @fenixalliance/abs-api-client, is licensed under the [MIT License](./LICENSE). The Alliance Business Suite platform it connects to is a separate, commercial product governed by its own [End User License Agreement](http://absuite.net/eula).

We welcome any contributions to the Alliance Business Suite development through pull requests on GitHub. Most of our active development is in the development branch, so we prefer to take pull requests there (particularly for new features). We try to make sure that all new code adheres to the Alliance Business Systems coding standards. Contributions to this package are accepted under the MIT License.


# Legal Notices

Alliance Business Systems and any contributors grant you a license to the documentation and other content in this repository under the [Creative Commons Attribution 4.0 International Public License](https://creativecommons.org/licenses/by/4.0/legalcode) and grant you a license to the code in this package under the [MIT License](./LICENSE).

Alliance Business Systems, Alliance Business Suite, Infinity Comex, and/or other Alliance Business Systems products and services referenced in the documentation may be trademarks or registered trademarks of Alliance Business Systems Inc. in the United States/or other countries. The licenses for this project do not grant you rights to use any of Alliance Business Systems's names, logos, or trademarks. Alliance Business Systems's general trademark guidelines can be found at http://docs.fenix-alliance.com.

Privacy information can be found at https://fenix-alliance.com/legal/policies/privacypolicy

Alliance Business Systems and any contributors reserve all other rights, whether under their respective copyrights, patents, or trademarks, whether by implication, estoppel, or otherwise.


<a href="https://www.producthunt.com/posts/alliance-business-suite?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-alliance-business-suite" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=300812&theme=dark" alt="Alliance Business Suite - Low-Code Next-Generation Business Development Platform. | Product Hunt" style="width: 250px; height: 54px;" width="250" height="54" /></a>