# Kododo.Way.Shell

Shared UI shell for the Kododo Way libraries (ConfigWay, CultureWay, RunWay, MonitorWay), from version 2.0 of each.

- One Way in an app looks and works as before (`app.UseConfigWay("/config")`), but its layout, theme, language and session handling come from the shell.
- Several Ways in an app can be shown in an optional panel (for example `/admin`) with navigation between all of them, one theme and one signed-in user.
- The shell serves React, MUI and the other shared libraries once, through an import map, to every Way.

## In an app

Way libraries register the shell themselves. Configure it and add the panel when you want one:

```csharp
builder.Services.AddWayShell(o =>
{
    o.Title = "Acme admin";
    o.HomeUrl = "/";
    o.LogoUrl = "~/logo.svg";
    o.AccentColor = "#08695f";
    o.WayNames["config"] = "Shop settings";
    o.Links.Add(new ShellLink("Docs", "/docs"));
    o.User = ctx => ctx.User.Identity?.IsAuthenticated == true
        ? new ShellUser(ctx.User.Identity.Name!) { SignOutUrl = "/logout" }
        : null;
});

app.UseConfigWay("/config").RequireAuthorization("Admin");
app.UseCultureWay("/translations").RequireAuthorization();
app.UseWayShell("/admin").RequireAuthorization();   // lists the Ways the user may open
```

The shell shows the app's logo, title and color (`AccentColor`, made darker or lighter where text in it would be hard to read) in every Way. `WayNames` renames a Way in the menu; otherwise it shows the Way's own name, in the user's language when the Way gives one. The UI is set in Inter, served by the app itself, so a Content Security Policy needs `font-src 'self'`.

The panel can also be the app's home page, `app.UseWayShell("/")`: it answers only at `/` itself, so every other address stays the app's. `ShellOptions.Notice` shows a note above every Way (for example on a public demo), and a Way with `IsHidden = true` opens in the panel without an item in its menu, e.g. an account page the user's name links to (`AccountUrl = "~/#/account/"`).

Outside the Development environment a Way or the panel answers `403` until you decide on its authorization: `RequireAuthorization(...)`, `AllowAnonymous()`, a fallback policy, or `ShellOptions.AllowAnonymous` for public demos. Undecided ones are reported in the log at startup.

## In a Way library

```csharp
public static RouteGroupBuilder UseMyWay(this IEndpointRouteBuilder endpoints, string path = "/my")
{
    var group = endpoints.MapWay(new WayModule("my", "My Way", typeof(MyWay).Assembly, "SPA/dist"), path);
    group.MapGroup("/api").MapRequests(typeof(MyWay).Assembly);   // the shell gives the module {path}/api as apiBase
    return group;
}
```

The module (`SPA/dist/way.js`, `way.css`) is built with the [`@kododo-dev/way-shell`](https://www.npmjs.com/package/@kododo-dev/way-shell) npm package of the same version and embedded with `<GenerateEmbeddedFilesManifest>true</GenerateEmbeddedFilesManifest>`. `WayModule` also takes `Icon`, `Names` (the name in other languages, e.g. `["pl"] = "Ustawienia"`), `IsHidden` and `IsSensitive`.

## License

MIT
