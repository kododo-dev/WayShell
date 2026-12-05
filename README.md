# Way.Shell

Shared UI shell for the [Kododo](https://github.com/kododo-dev) Way libraries: [ConfigWay](https://github.com/kododo-dev/ConfigWay), [CultureWay](https://github.com/kododo-dev/CultureWay), [RunWay](https://github.com/kododo-dev/RunWay) and [MonitorWay](https://github.com/kododo-dev/MonitorWay), from version 2.0 of each.

Each Way embeds a web UI in an ASP.NET Core app. Before 2.0 every Way shipped its own React app with its own copy of the layout, theme, translations and API client. Way.Shell takes those over:

- One Way in an app looks and works as before (`app.UseConfigWay("/config")`), with the layout, theme, language and session handling coming from the shell.
- Several Ways in an app can also be shown together in one panel (for example `/admin`), with one menu, theme and user.
- An app has one React and MUI: the shell serves the shared libraries once, through an import map, and each Way's UI is a small ES module loaded into it.

## Packages

| Package | What it is |
|---|---|
| [`Kododo.Way.Shell`](src/Way.Shell) (NuGet, net10/11) | The shell: Way registry, shell page and API, shared libraries, the optional panel. Referenced by every Way library. |
| [`@kododo-dev/way-shell`](src/way-shell) (npm) | Module contract, runtime hooks and the `wayModule()` Vite preset for building a Way's UI. |

Both are versioned and released together from this repository; the major version is the version of the module contract.

A Way's UI imports the runtime of the app's Kododo.Way.Shell. A Way that uses a part added in a minor release needs at least that release, so its package must require it (see [the npm package](src/way-shell#writing-a-module)).

## The app's look

To its users the panel is a part of the app, so it has the app's name, logo and color and names its sections after what they do:

```csharp
builder.Services.AddWayShell(o =>
{
    o.Title = "My shop";
    o.LogoUrl = "~/logo.svg";
    o.AccentColor = "#08695f";              // made darker or lighter where text in it would be hard to read
    o.WayNames["config"] = "Shop settings"; // instead of the Way's own name
});
```

Without `WayNames` the menu shows a Way's own name, in the user's language when the Way gives one (`WayModule.Names`).

A demo that shows which library makes which section can add a line under each name, e.g. `o.WayHints["config"] = "ConfigWay"`. A real app leaves it out.

The UI is set in [Inter](https://github.com/rsms/inter) (SIL Open Font License), served by the app itself; a Content Security Policy needs `font-src 'self'`. Without it the page falls back to a system font.

## Building

```bash
# npm package
cd src/way-shell
npm ci
npm run lint && npm run typecheck && npm test && npm run build

# the shell's UI (embedded in Kododo.Way.Shell) and the demo's module
cd ../Way.Shell/UI && npm ci && npm run build
cd ../../Way.Shell.Demo/UI && npm ci && npm run build

# .NET
cd ../.. && dotnet test WayShell.slnx
dotnet run --project Way.Shell.Demo   # http://localhost:5085
```

The design and the plan (in Polish) are in [docs/architecture.md](docs/architecture.md).

## License

[MIT](LICENSE)
