# Localization

Translations are ES5 JavaScript dictionaries under `src/locales/` so packaged webOS applications need no local JSON XHR. Use `data-i18n` for static text and `VeyloI18n.t(key, params)` for dynamic text. English is the fallback. Add a language dictionary, load it in index.html, and add its code to the supported language selector and i18n mode validation. Keep server-provided titles and English diagnostics unchanged. System locale detection uses PalmServiceBridge where available, with navigator.language fallback. Test on hardware with automatic and manual settings.
