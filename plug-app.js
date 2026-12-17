// =====================================================================
//  plug-app.js – Web-App für ESPHome-Steckdosen (plug-core / plug-timer)
//  Wird per web_server: js_include in die Firmware eingebettet. Keine externen Dateien,
//  läuft auch ohne Internet (nur die Ortssuche braucht Internet im Browser).
//  Symbole: Tabler Icons (MIT-Lizenz), https://tabler.io/icons
// =====================================================================

const ICONS = {"bolt":"<path d=\"M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11\" />","calendar-time":"<path d=\"M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4\" /><path d=\"M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /><path d=\"M15 3v4\" /><path d=\"M7 3v4\" /><path d=\"M3 11h16\" /><path d=\"M18 16.496v1.504l1 1\" />","home-shield":"<path d=\"M5 12h-2l9 -9l7.636 7.636\" /><path d=\"M5 12v7a2 2 0 0 0 2 2h5\" /><path d=\"M9 21v-6a2 2 0 0 1 2 -2h1.5\" /><path d=\"M22 16c0 4 -2.5 6 -3.5 6s-3.5 -2 -3.5 -6c1 0 2.5 -.5 3.5 -1.5c1 1 2.5 1.5 3.5 1.5\" />","message-2":"<path d=\"M8 9h8\" /><path d=\"M8 13h6\" /><path d=\"M9 18h-3a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-3l-3 3l-3 -3\" />","settings":"<path d=\"M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065\" /><path d=\"M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" />","power":"<path d=\"M7 6a7.75 7.75 0 1 0 10 0\" /><path d=\"M12 4l0 8\" />","bulb":"<path d=\"M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7\" /><path d=\"M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3\" /><path d=\"M9.7 17l4.6 0\" />","bulb-off":"<path d=\"M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7\" /><path d=\"M11.089 7.083a5 5 0 0 1 5.826 5.84m-1.378 2.611a5.012 5.012 0 0 1 -.537 .466a3.5 3.5 0 0 0 -1 3a2 2 0 1 1 -4 0a3.5 3.5 0 0 0 -1 -3a5 5 0 0 1 -.528 -7.544\" /><path d=\"M9.7 17h4.6\" /><path d=\"M3 3l18 18\" />","switch-3":"<path d=\"M3 17h2.397a5 5 0 0 0 4.096 -2.133l.177 -.253m3.66 -5.227l.177 -.254a5 5 0 0 1 4.096 -2.133h3.397\" /><path d=\"M18 4l3 3l-3 3\" /><path d=\"M3 7h2.397a5 5 0 0 1 4.096 2.133l4.014 5.734a5 5 0 0 0 4.096 2.133h3.397\" /><path d=\"M18 20l3 -3l-3 -3\" />","clock-hour-4":"<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /><path d=\"M12 12l3 2\" /><path d=\"M12 7v5\" />","sunrise":"<path d=\"M3 17h1m16 0h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7m-9.7 5.7a4 4 0 0 1 8 0\" /><path d=\"M3 21l18 0\" /><path d=\"M12 9v-6l3 3m-6 0l3 -3\" />","sunset-2":"<path d=\"M3 13h1\" /><path d=\"M20 13h1\" /><path d=\"M5.6 6.6l.7 .7\" /><path d=\"M18.4 6.6l-.7 .7\" /><path d=\"M8 13a4 4 0 1 1 8 0\" /><path d=\"M3 17h18\" /><path d=\"M7 20h5\" /><path d=\"M16 20h1\" /><path d=\"M12 5v-1\" />","dice-5":"<path d=\"M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14\" /><path d=\"M8 8.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" /><path d=\"M15 8.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" /><path d=\"M15 15.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" /><path d=\"M8 15.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" /><path d=\"M11.5 12a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0\" fill=\"currentColor\" />","pencil":"<path d=\"M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4\" /><path d=\"M13.5 6.5l4 4\" />","trash":"<path d=\"M4 7l16 0\" /><path d=\"M10 11l0 6\" /><path d=\"M14 11l0 6\" /><path d=\"M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12\" /><path d=\"M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3\" />","circle-plus":"<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /><path d=\"M9 12h6\" /><path d=\"M12 9v6\" />","plug-connected":"<path d=\"M7 12l5 5l-1.5 1.5a3.536 3.536 0 1 1 -5 -5l1.5 -1.5\" /><path d=\"M17 12l-5 -5l1.5 -1.5a3.536 3.536 0 1 1 5 5l-1.5 1.5\" /><path d=\"M3 21l2.5 -2.5\" /><path d=\"M18.5 5.5l2.5 -2.5\" /><path d=\"M10 11l-2 2\" /><path d=\"M13 14l-2 2\" />","wifi":"<path d=\"M12 18l.01 0\" /><path d=\"M9.172 15.172a4 4 0 0 1 5.656 0\" /><path d=\"M6.343 12.343a8 8 0 0 1 11.314 0\" /><path d=\"M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0\" />","wifi-off":"<path d=\"M12 18l.01 0\" /><path d=\"M9.172 15.172a4 4 0 0 1 5.656 0\" /><path d=\"M6.343 12.343a7.963 7.963 0 0 1 3.864 -2.14m4.163 .155a7.965 7.965 0 0 1 3.287 2\" /><path d=\"M3.515 9.515a12 12 0 0 1 3.544 -2.455m3.101 -.92a12 12 0 0 1 10.325 3.374\" /><path d=\"M3 3l18 18\" />","sun":"<path d=\"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /><path d=\"M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7\" />","moon-stars":"<path d=\"M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008\" /><path d=\"M17 4a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2\" /><path d=\"M19 11h2m-1 -1v2\" />","map-pin":"<path d=\"M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /><path d=\"M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0\" />","search":"<path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /><path d=\"M21 21l-6 -6\" />","current-location":"<path d=\"M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /><path d=\"M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0\" /><path d=\"M12 2l0 2\" /><path d=\"M12 20l0 2\" /><path d=\"M20 12l2 0\" /><path d=\"M2 12l2 0\" />","check":"<path d=\"M5 12l5 5l10 -10\" />","x":"<path d=\"M18 6l-12 12\" /><path d=\"M6 6l12 12\" />","alert-triangle":"<path d=\"M12 9v4\" /><path d=\"M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0\" /><path d=\"M12 16h.01\" />","shield-check":"<path d=\"M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06\" /><path d=\"M15 19l2 2l4 -4\" />","alarm":"<path d=\"M5 13a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /><path d=\"M12 10l0 3l2 0\" /><path d=\"M7 4l-2.75 2\" /><path d=\"M17 4l2.75 2\" />","alarm-off":"<path d=\"M7.587 7.566a7 7 0 1 0 9.833 9.864m1.35 -2.645a7 7 0 0 0 -8.536 -8.56\" /><path d=\"M12 12v1h1\" /><path d=\"M5.261 5.265l-1.011 .735\" /><path d=\"M17 4l2.75 2\" /><path d=\"M3 3l18 18\" />","hourglass":"<path d=\"M6.5 7h11\" /><path d=\"M6.5 17h11\" /><path d=\"M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1\" /><path d=\"M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1\" />","calendar-stats":"<path d=\"M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4\" /><path d=\"M18 14v4h4\" /><path d=\"M14 18a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /><path d=\"M15 3v4\" /><path d=\"M7 3v4\" /><path d=\"M3 11h16\" />","chart-arcs":"<path d=\"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /><path d=\"M16.924 11.132a5 5 0 1 0 -4.056 5.792\" /><path d=\"M3 12a9 9 0 1 0 9 -9\" />","wave-sine":"<path d=\"M21 12h-2c-.894 0 -1.662 -.857 -1.761 -2c-.296 -3.45 -.749 -6 -2.749 -6s-2.5 3.582 -2.5 8s-.5 8 -2.5 8s-2.452 -2.547 -2.749 -6c-.1 -1.147 -.867 -2 -1.763 -2h-2\" />","adjustments-alt":"<path d=\"M4 8h4v4h-4l0 -4\" /><path d=\"M6 4l0 4\" /><path d=\"M6 12l0 8\" /><path d=\"M10 14h4v4h-4l0 -4\" /><path d=\"M12 4l0 10\" /><path d=\"M12 18l0 2\" /><path d=\"M16 5h4v4h-4l0 -4\" /><path d=\"M18 4l0 1\" /><path d=\"M18 9l0 11\" />","sparkles":"<path d=\"M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6\" />","arrows-horizontal":"<path d=\"M7 8l-4 4l4 4\" /><path d=\"M17 8l4 4l-4 4\" /><path d=\"M3 12l18 0\" />","arrow-right":"<path d=\"M5 12l14 0\" /><path d=\"M13 18l6 -6\" /><path d=\"M13 6l6 6\" />","arrow-left":"<path d=\"M5 12l14 0\" /><path d=\"M5 12l6 6\" /><path d=\"M5 12l6 -6\" />","refresh":"<path d=\"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4\" /><path d=\"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4\" />","upload":"<path d=\"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2\" /><path d=\"M7 9l5 -5l5 5\" /><path d=\"M12 4l0 12\" />","world":"<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /><path d=\"M3.6 9h16.8\" /><path d=\"M3.6 15h16.8\" /><path d=\"M11.5 3a17 17 0 0 0 0 18\" /><path d=\"M12.5 3a17 17 0 0 1 0 18\" />","list-details":"<path d=\"M13 5h8\" /><path d=\"M13 9h5\" /><path d=\"M13 15h8\" /><path d=\"M13 19h5\" /><path d=\"M3 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4\" /><path d=\"M3 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4\" />","terminal-2":"<path d=\"M8 9l3 3l-3 3\" /><path d=\"M13 15l3 0\" /><path d=\"M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -12\" />","player-pause":"<path d=\"M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12\" /><path d=\"M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12\" />","player-play":"<path d=\"M7 4v16l13 -8l-13 -8\" />","copy":"<path d=\"M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666\" /><path d=\"M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1\" />","hand-finger":"<path d=\"M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5\" /><path d=\"M11 11.5v-2a1.5 1.5 0 1 1 3 0v2.5\" /><path d=\"M14 10.5a1.5 1.5 0 0 1 3 0v1.5\" /><path d=\"M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\" />","calendar-plus":"<path d=\"M12.5 21h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v5\" /><path d=\"M16 3v4\" /><path d=\"M8 3v4\" /><path d=\"M4 11h16\" /><path d=\"M16 19h6\" /><path d=\"M19 16v6\" />","calendar-x":"<path d=\"M13 21h-7a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6.5\" /><path d=\"M16 3v4\" /><path d=\"M8 3v4\" /><path d=\"M4 11h16\" /><path d=\"M22 22l-5 -5\" /><path d=\"M17 22l5 -5\" />","clock-check":"<path d=\"M20.942 13.021a9 9 0 1 0 -9.407 7.967\" /><path d=\"M12 7v5l3 3\" /><path d=\"M15 19l2 2l4 -4\" />","sun-high":"<path d=\"M14.828 14.828a4 4 0 1 0 -5.656 -5.656a4 4 0 0 0 5.656 5.656\" /><path d=\"M6.343 17.657l-1.414 1.414\" /><path d=\"M6.343 6.343l-1.414 -1.414\" /><path d=\"M17.657 6.343l1.414 -1.414\" /><path d=\"M17.657 17.657l1.414 1.414\" /><path d=\"M4 12h-2\" /><path d=\"M12 4v-2\" /><path d=\"M20 12h2\" /><path d=\"M12 20v2\" />","chevron-right":"<path d=\"M9 6l6 6l-6 6\" />","chevron-down":"<path d=\"M6 9l6 6l6 -6\" />","plug":"<path d=\"M9.785 6l8.215 8.215l-2.054 2.054a5.81 5.81 0 1 1 -8.215 -8.215l2.054 -2.054\" /><path d=\"M4 20l3.5 -3.5\" /><path d=\"M15 4l-3.5 3.5\" /><path d=\"M20 9l-3.5 3.5\" />","plug-off":"<path d=\"M16.123 16.092l-.177 .177a5.81 5.81 0 1 1 -8.215 -8.215l.159 -.159\" /><path d=\"M4 20l3.5 -3.5\" /><path d=\"M15 4l-3.5 3.5\" /><path d=\"M20 9l-3.5 3.5\" /><path d=\"M3 3l18 18\" />","info-circle":"<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /><path d=\"M12 9h.01\" /><path d=\"M11 12h1v4h1\" />","device-floppy":"<path d=\"M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2\" /><path d=\"M10 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /><path d=\"M14 4l0 4l-6 0l0 -4\" />","rotate-clockwise":"<path d=\"M4.05 11a8 8 0 1 1 .5 4m-.5 5v-5h5\" />","language":"<path d=\"M9 6.371c0 4.418 -2.239 6.629 -5 6.629\" /><path d=\"M4 6.371h7\" /><path d=\"M5 9c0 2.144 2.252 3.908 6 4\" /><path d=\"M12 20l4 -9l4 9\" /><path d=\"M19.1 18h-6.2\" /><path d=\"M6.694 3l.793 .582\" />","pig-money":"<path d=\"M15 11v.01\" /><path d=\"M5.173 8.378a3 3 0 1 1 4.656 -1.377\" /><path d=\"M16 4v3.803a6.019 6.019 0 0 1 2.658 3.197h1.341a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-1.342c-.336 .95 -.907 1.8 -1.658 2.473v2.027a1.5 1.5 0 0 1 -3 0v-.583a6.04 6.04 0 0 1 -1 .083h-4a6.04 6.04 0 0 1 -1 -.083v.583a1.5 1.5 0 0 1 -3 0v-2l0 -.027a6 6 0 0 1 4 -10.473h2.5l4.5 -3\" />","coin-euro":"<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /><path d=\"M14.401 8c-.669 -.628 -1.5 -1 -2.401 -1c-2.21 0 -4 2.239 -4 5s1.79 5 4 5c.9 0 1.731 -.372 2.4 -1\" /><path d=\"M7 10.5h4\" /><path d=\"M7 13.5h4\" />","chart-histogram":"<path d=\"M3 3v18h18\" /><path d=\"M20 18v3\" /><path d=\"M16 16v5\" /><path d=\"M12 13v8\" /><path d=\"M8 16v5\" /><path d=\"M3 11c6 0 5 -5 9 -5s3 5 9 5\" />","calendar-month":"<path d=\"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12\" /><path d=\"M16 3v4\" /><path d=\"M8 3v4\" /><path d=\"M4 11h16\" /><path d=\"M8 14v4\" /><path d=\"M12 14v4\" /><path d=\"M16 14v4\" />","route":"<path d=\"M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /><path d=\"M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4\" /><path d=\"M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5\" />","zzz":"<path d=\"M4 12h6l-6 8h6\" /><path d=\"M14 4h6l-6 8h6\" />","battery-3":"<path d=\"M6 7h11a2 2 0 0 1 2 2v.5a.5 .5 0 0 0 .5 .5a.5 .5 0 0 1 .5 .5v3a.5 .5 0 0 1 -.5 .5a.5 .5 0 0 0 -.5 .5v.5a2 2 0 0 1 -2 2h-11a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2\" /><path d=\"M7 10l0 4\" /><path d=\"M10 10l0 4\" /><path d=\"M13 10l0 4\" />","battery-2":"<path d=\"M6 7h11a2 2 0 0 1 2 2v.5a.5 .5 0 0 0 .5 .5a.5 .5 0 0 1 .5 .5v3a.5 .5 0 0 1 -.5 .5a.5 .5 0 0 0 -.5 .5v.5a2 2 0 0 1 -2 2h-11a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2\" /><path d=\"M7 10l0 4\" /><path d=\"M10 10l0 4\" />","robot":"<path d=\"M6 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -4\" /><path d=\"M12 2v2\" /><path d=\"M9 12v9\" /><path d=\"M15 12v9\" /><path d=\"M5 16l4 -2\" /><path d=\"M15 14l4 2\" /><path d=\"M9 18h6\" /><path d=\"M10 8v.01\" /><path d=\"M14 8v.01\" />","chart-line":"<path d=\"M4 19l16 0\" /><path d=\"M4 15l4 -6l4 2l4 -5l4 4\" />","plus":"<path d=\"M12 5l0 14\" /><path d=\"M5 12l14 0\" />","home":"<path d=\"M5 12l-2 0l9 -9l9 9l-2 0\" /><path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\" /><path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\" />","plane":"<path d=\"M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3l4 7\" />","player-stop":"<path d=\"M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10\" />","lock":"<path d=\"M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6\" /><path d=\"M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0\" /><path d=\"M8 11v-4a4 4 0 1 1 8 0v4\" />","lock-open":"<path d=\"M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6\" /><path d=\"M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /><path d=\"M8 11v-5a4 4 0 0 1 8 0\" />","key":"<path d=\"M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0\" /><path d=\"M15 9h.01\" />","download":"<path d=\"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2\" /><path d=\"M7 11l5 5l5 -5\" /><path d=\"M12 4l0 12\" />","shield-lock":"<path d=\"M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3\" /><path d=\"M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /><path d=\"M12 12l0 2.5\" />","typography":"<path d=\"M4 20l3 0\" /><path d=\"M14 20l7 0\" /><path d=\"M6.9 15l6.9 0\" /><path d=\"M10.2 6.3l5.8 13.7\" /><path d=\"M5 20l6 -16l2 0l7 16\" />","access-point":"<path d=\"M12 12l0 .01\" /><path d=\"M14.828 9.172a4 4 0 0 1 0 5.656\" /><path d=\"M17.657 6.343a8 8 0 0 1 0 11.314\" /><path d=\"M9.168 14.828a4 4 0 0 1 0 -5.656\" /><path d=\"M6.337 17.657a8 8 0 0 1 0 -11.314\" />","antenna":"<path d=\"M20 4v8\" /><path d=\"M16 4.5v7\" /><path d=\"M12 5v16\" /><path d=\"M8 5.5v5\" /><path d=\"M4 6v4\" /><path d=\"M20 8h-16\" />","adjustments":"<path d=\"M4 10a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /><path d=\"M6 4v4\" /><path d=\"M6 12v8\" /><path d=\"M10 16a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /><path d=\"M12 4v10\" /><path d=\"M12 18v2\" /><path d=\"M16 7a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /><path d=\"M18 4v1\" /><path d=\"M18 9v11\" />","file-search":"<path d=\"M14 3v4a1 1 0 0 0 1 1h4\" /><path d=\"M12 21h-5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v4.5\" /><path d=\"M14 17.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0\" /><path d=\"M18.5 19.5l2.5 2.5\" />","coins":"<path d=\"M9 14c0 1.657 2.686 3 6 3s6 -1.343 6 -3s-2.686 -3 -6 -3s-6 1.343 -6 3\" /><path d=\"M9 14v4c0 1.656 2.686 3 6 3s6 -1.344 6 -3v-4\" /><path d=\"M3 6c0 1.072 1.144 2.062 3 2.598s4.144 .536 6 0c1.856 -.536 3 -1.526 3 -2.598c0 -1.072 -1.144 -2.062 -3 -2.598s-4.144 -.536 -6 0c-1.856 .536 -3 1.526 -3 2.598\" /><path d=\"M3 6v10c0 .888 .772 1.45 2 2\" /><path d=\"M3 11c0 .888 .772 1.45 2 2\" />","link":"<path d=\"M9 15l6 -6\" /><path d=\"M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464\" /><path d=\"M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463\" />","external-link":"<path d=\"M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6\" /><path d=\"M11 13l9 -9\" /><path d=\"M15 4h5v5\" />","loader-2":"<path d=\"M12 3a9 9 0 1 0 9 9\" />","network":"<path d=\"M6 9a6 6 0 1 0 12 0a6 6 0 0 0 -12 0\" /><path d=\"M12 3c1.333 .333 2 2.333 2 6s-.667 5.667 -2 6\" /><path d=\"M12 3c-1.333 .333 -2 2.333 -2 6s.667 5.667 2 6\" /><path d=\"M6 9h12\" /><path d=\"M3 20h7\" /><path d=\"M14 20h7\" /><path d=\"M10 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /><path d=\"M12 15v3\" />","tag":"<path d=\"M6.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /><path d=\"M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3\" />","antenna-bars-1":"<path d=\"M6 18l0 .01\" /><path d=\"M10 18l0 .01\" /><path d=\"M14 18l0 .01\" /><path d=\"M18 18l0 .01\" />","antenna-bars-2":"<path d=\"M6 18l0 -3\" /><path d=\"M10 18l0 .01\" /><path d=\"M14 18l0 .01\" /><path d=\"M18 18l0 .01\" />","antenna-bars-3":"<path d=\"M6 18l0 -3\" /><path d=\"M10 18l0 -6\" /><path d=\"M14 18l0 .01\" /><path d=\"M18 18l0 .01\" />","antenna-bars-4":"<path d=\"M6 18l0 -3\" /><path d=\"M10 18l0 -6\" /><path d=\"M14 18l0 -9\" /><path d=\"M18 18l0 .01\" />","antenna-bars-5":"<path d=\"M6 18l0 -3\" /><path d=\"M10 18l0 -6\" /><path d=\"M14 18l0 -9\" /><path d=\"M18 18l0 -12\" />","arrows-exchange":"<path d=\"M7 10h14l-4 -4\" /><path d=\"M17 14h-14l4 4\" />"};

const T = {
  de: {
    start: 'Start', plan: 'Zeitplan', sim: 'Simulation', log: 'Statistik', setup: 'Setup',
    on: 'Ein', off: 'Aus', tog: 'Wechseln', switchedOn: 'Eingeschaltet', switchedOff: 'Ausgeschaltet',
    voltage: 'Spannung', current: 'Strom', today: 'Heute', total: 'Gesamt',
    ovlTripped: 'Überlast ausgelöst', loadPct: 'Auslastung', tripped: 'Ausgelöst', ovlAt: 'bei', ovlOk: 'Überlastschutz OK', limit: 'Grenze', reOn: 'Wieder einschalten',
    nextTimer: 'Nächster Timer', noNext: 'Heute keine Schaltung mehr', sunToday: 'Sonne heute', setLoc: 'Standort setzen',
    sunrise: 'Sonnenaufgang', sunset: 'Sonnenuntergang', daylight: 'Tageslicht', noLoc: 'Für Sonnenzeiten fehlt der Standort.',
    allTimers: 'Alle Timer', active: 'aktiv', paused: 'pausiert', allPaused: 'Alle Timer pausiert', next: 'nächster',
    addTimer: 'Timer hinzufügen', maxTimers: 'Alle 10 Plätze sind belegt.', editTimer: 'Timer bearbeiten', newTimer: 'Neuer Timer',
    action: 'Aktion', trigger: 'Auslöser', time: 'Uhrzeit', rise: 'Aufgang', set: 'Untergang', offset: 'Versatz',
    todayAt: 'Heute um', adapts: 'passt sich jeden Tag an', weekdays: 'Wochentage',
    days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], daily: 'Täglich', workdays: 'Mo–Fr', weekend: 'Wochenende',
    random: 'Zufall', randOff: 'aus', both: 'beide', rdBoth: 'Beides', rdLater: 'Später', rdEarlier: 'Früher', later: 'nur später', earlier: 'nur früher',
    between: 'Schaltet jeden Tag zufällig zwischen', and: 'und', exactly: 'Schaltet genau um',
    channels: 'Gilt für', all: 'Alle', none: 'Keine', save: 'Speichern', cancel: 'Abbrechen', del: 'Löschen',
    confirmDel: 'Diesen Timer wirklich löschen?', needDay: 'Wähle mindestens einen Wochentag.', needCh: 'Wähle mindestens einen Kanal.',
    events: 'Ereignisse', live: 'Live-Log', fAll: 'Alle', fSw: 'Schalten', fWarn: 'Warnungen', fSys: 'System',
    noEvents: 'Noch keine Ereignisse.', evHint: 'Letzte 30 Ereignisse seit dem Start. Dauerhaft im Logbuch von Home Assistant.',
    afterStart: 's nach Start', pause: 'Pause', resume: 'Weiter', copy: 'Kopieren', copied: 'In die Zwischenablage kopiert',
    liveNote: 'neueste Zeile unten', waiting: 'Warte auf Logzeilen …',
    lv: { D: 'Debug', I: 'Info', W: 'Warnung', E: 'Fehler' },
    wzTitle: 'Willkommen', wzText: 'Diese Dose ist noch nicht mit deinem WLAN verbunden.', wzWifi: 'WLAN', wzNets: 'Netze in der Nähe', wzScan: 'Netze suchen',
    wzNone: 'Keine Netze gefunden. Namen eintippen oder „Netze suchen“ tippen.', wzSsid: 'WLAN-Name', wzPass: 'WLAN-Passwort (leer = offenes Netz)', connected: 'verbunden',
    wzHa: 'Home Assistant', wzHaYes: 'Mit Home Assistant', wzHaNo: 'Ohne Home Assistant',
    wzHaYesTxt: 'Nach der Einrichtung hat Home Assistant 30 Minuten Zeit, die Dose zu finden und hinzuzufügen. Danach läuft die Verbindung nur noch verschlüsselt.',
    wzHaNoTxt: 'Die Dose nimmt keine Verbindung von Home Assistant an und läuft nur für sich (Web-App, Timer). Später unter Setup änderbar.',
    wzPwHint: 'Ein Web-Passwort ist freiwillig. Du kannst es später unter Setup → Zugang setzen. Ohne Passwort kann jeder im Heimnetz die Dose bedienen und neue Firmware aufspielen.',
    wzSave: 'Speichern und verbinden', wzNoSsid: 'Bitte den WLAN-Namen angeben.', wzPassLen: 'Das WLAN-Passwort hat mindestens 8 Zeichen.',
    wzTest: 'Prüfe WLAN {ssid} …', wzTestTxt: 'Die Dose testet die Verbindung, das dauert bis zu 40 Sekunden. Bitte auf dieser Seite bleiben.',
    wzDone: 'Gespeichert', wzDoneTxt: 'Die Dose startet neu und verbindet sich mit {ssid}.',
    wzDoneHint: 'Warte etwa 30 Sekunden, bis die Dose neu gestartet ist, und verbinde dein Handy wieder mit deinem Heim-WLAN. Dann klappt der Link:',
    accTitle: 'Zugang und WLAN', pwTitle: 'Web-Passwort', pwOffTxt: 'nicht gesetzt (alles offen im Heimnetz)', pwOnTxt: 'aktiv, Benutzer', pwYamlTxt: 'Der Zugang ist fest in der Firmware eingetragen.',
    pwHint: 'Freiwillig. Ohne Passwort kann jeder im Heimnetz die Dose bedienen und Firmware hochladen. Mit Passwort schützt es die Web-App, den Upload und die ESPHome-OTA. firmware-liberator fragt dann beim Flashen nach diesem Passwort.',
    pwSet: 'Passwort setzen', pwChange: 'Ändern', pwRemove: 'Entfernen', pwRmAsk: 'Passwort wirklich entfernen?', pwUser: 'Benutzername', pwNew: 'Passwort (8–64 Zeichen)', pwRep: 'Passwort wiederholen',
    pwRule: 'Benutzername: Buchstaben, Ziffern, . _ -  ·  Passwort: 8–64 Zeichen, ohne " und \\', pwMismatch: 'Die beiden Passwörter sind verschieden.',
    pwSaved: 'Gespeichert. Die Seite lädt neu, der Browser fragt dann nach Benutzer und Passwort.', pwRemoved: 'Passwort entfernt, die Web-App ist wieder offen.',
    haUse: 'Home Assistant', haReadyTxt: 'Bereit zum Hinzufügen, noch {n} min', haPairedTxt: 'Verschlüsselt gekoppelt', haPairedConn: 'Verbunden (verschlüsselt)', haOffTxt: 'Aus: Home Assistant kann sich nicht verbinden',
    haClosedTxt: 'Zeitfenster abgelaufen. Dose neu starten und in Home Assistant hinzufügen.', haOffBtn: 'Home Assistant nicht verwenden', haOnBtn: 'Home Assistant wieder erlauben',
    haAskOff: 'Kopplung wird gelöscht, die Dose startet neu.', haAskOn: 'Die Dose startet neu, danach 30 min Zeit zum Hinzufügen.', restarting: 'Die Dose startet neu …',
    wfTitle: 'WLAN', wfCur: 'Aktuell', wfChange: 'WLAN wechseln', wfSlot: 'WLAN {n}', wfEmpty: 'leer', wfActive: 'verbunden', wfEdit: 'Bearbeiten', wfDel: 'Löschen', wfDelQ: 'WLAN 2 löschen?', wfSlotHint: 'Sind beide WLANs erreichbar, nimmt die Dose das mit dem besseren Empfang. Fällt eins aus, wechselt sie zum anderen.', wfPassAgain: 'Das Passwort bitte neu eingeben.',
    btnHint: 'Taste an der Dose: 3–5 s halten = Web-Passwort entfernen · 6–9 s = Einrichtung wie neu (WLANs löschen) · 10 s = sicherer Modus.',
    accHintT: 'Web-Passwort', accHint: 'Optional kannst du die Web-App mit einem Passwort schützen. Ohne Passwort bleibt alles offen im Heimnetz.', accSetup: 'Einrichten', later: 'Später',
    newVer: 'Neue Version {v} verfügbar', newVerHow: 'Datei herunterladen und hier hochladen.', dl: 'Laden', upToDate: 'Firmware ist aktuell',
    accRes: { wifi_bad: 'Keine Verbindung mit diesem WLAN. Name und Passwort prüfen und nochmal versuchen.', wifi2_ok: 'WLAN 2 gespeichert, gilt sofort.', wifi2_del: 'WLAN 2 gelöscht.', wifi2_same: 'WLAN 2 ist dasselbe wie WLAN 1.', ok: 'Gespeichert.', reset: 'Passwort entfernt.', yaml: 'Der Zugang ist fest in der Firmware eingetragen.', format: 'Eingabe unvollständig.', user: 'Benutzername: 1–32 Zeichen, nur Buchstaben, Ziffern, . _ -',
      pass: 'Passwort: 8–64 Zeichen, ohne " und \\', ssid: 'WLAN-Name: 1–32 Zeichen', wpass: 'WLAN-Passwort: 8–63 Zeichen', wifi_try: 'Verbinde … bis zu 30 s. Bei Erfolg kann sich die Adresse ändern.',
      wifi_ok: 'WLAN gewechselt. Reagiert die Seite nicht mehr, die neue Adresse im Router nachsehen.', wifi_fail: 'Das neue WLAN war nicht erreichbar. Die Dose ist zurück im bisherigen WLAN.', restart: 'Die Dose startet neu …' },
    ev: { ha_paired: 'Mit Home Assistant gekoppelt – Neustart', reset: 'Zähler zurückgesetzt', ap_on: 'Hotspot geöffnet (Taste)', ap_ext: 'Hotspot verlängert (Taste)', ap_off: 'Hotspot geschlossen', acc_set: 'Web-Passwort gesetzt', acc_reset: 'Web-Passwort entfernt', ha_on: 'Home Assistant erlaubt', ha_off: 'Home Assistant gesperrt', wifi_set: 'WLAN gewechselt', wifi_clear: 'WLAN gelöscht (Taste)', cal_ok: 'Kalibrierung eingetragen', cal_bad: 'Kalibrierung ungültig (Anzahl Zahlen)', cal_del: 'Kalibrierungs-Kopie gelöscht', wifi2_set: 'WLAN 2 gespeichert', wifi2_del: 'WLAN 2 gelöscht', 
      on: 'Eingeschaltet', off: 'Ausgeschaltet', ovl: 'Überlast ausgelöst', ovl_ack: 'Überlast quittiert', boot: 'Neustart',
      net_up: 'Netzwerk verbunden', net_down: 'Netzwerk getrennt', time: 'Uhrzeit synchronisiert', tset: 'gespeichert', tdel: 'gelöscht',
      loc: 'Standort gesetzt', limit: 'Überlastgrenze geändert', master_on: 'Alle Timer aktiviert', master_off: 'Alle Timer pausiert',
    },
    src: { restore: 'nach Start',  button: 'Taster', ext: 'App / Home Assistant', overload: 'Überlast', boot: 'Start', presence: 'Anwesenheitssimulation' },
    plugSet: 'Steckdose', rsTitle: 'Nach Stromausfall', rs: { RESTORE_DEFAULT_OFF: 'Letzter Zustand, sonst aus', RESTORE_DEFAULT_ON: 'Letzter Zustand, sonst an', ALWAYS_OFF: 'Immer aus', ALWAYS_ON: 'Immer an' },
    rsHint: 'Gilt nach Stromausfall, Update und Neustart. Eine ausgelöste Überlast bleibt immer aus.', btnLock: 'Tastensperre', btnLockSub: 'Die Taste schaltet das Relais nicht. 3× drücken (Hotspot) und langes Halten funktionieren weiter.',
    rst: { today: 'Heute', hist: '30-Tage-Verlauf', trip: 'Seit Reset', all: 'Alle Zähler', oh: 'Betriebsstunden' },
    ohTitle: 'Betriebsstunden', ohSub: 'Zählt auch ohne WLAN und Uhrzeit', ohRelay: 'Relais an', ohRun: 'Gerät lief', ohOver: 'über', ohThr: 'Zählt ab', ohRstN: 'Betriebsstunden',
    mkTitle: 'Ablesemarken', mkSub: 'Zählerstand festhalten und den Verbrauch seither auswerten', mkAdd: 'Marke setzen', mkFull: 'Alle 10 Marken belegt – lösche eine alte.', mkNone: 'Noch keine Marke. Setze eine, z. B. zum Saisonstart.',
    mkNote: 'Bemerkung', mkNotePh: 'z. B. Poolpumpe Saison 2026', mkVal: 'Zählerstand', mkNow: 'Aktuell übernehmen', mkHand: 'Von Hand', mkDate: 'Datum', mkSave: 'Speichern', mkEdit: 'Marke bearbeiten', mkNew: 'Neue Marke',
    mkUsed: 'Verbrauch', mkAvg: 'Ø pro Tag', mkDays: 'Tage', mkAt: 'Stand', mkRun: 'Lief', mkDelQ: 'Marke löschen?', mkDel: 'Löschen', mkErrVal: 'Bitte einen Zählerstand in kWh eingeben.', mkNoDate: 'ohne Datum', mkPriceNote: 'Kosten zum aktuellen Preis', mkName: 'Marke',
    rr: { power: 'Stromausfall', sw: 'Neustart / Update', crash: 'Absturz', brownout: 'Unterspannung', other: 'sonstiger Grund' },
    location: 'Standort', notSet: 'Nicht gesetzt', search: 'Ort oder PLZ suchen', searchBtn: 'Suchen',
    searchHint: 'Nutzt OpenStreetMap über deinen Browser. Die Dose selbst braucht kein Internet.',
    noResults: 'Nichts gefunden.', searchFail: 'Suche nicht erreichbar. Hat dein Browser Internet?',
    useGps: 'Standort vom Gerät abfragen', gpsFail: 'Dein Browser gibt den Standort nur über HTTPS frei. Die Dose läuft unter http://, deshalb wird die Abfrage meist blockiert. Nutze die Ortssuche oder gib die Koordinaten ein.',
    manual: 'Koordinaten eingeben', lat: 'Breite', lon: 'Länge', badCoords: 'Gib gültige Koordinaten ein, zum Beispiel 51.95 und 11.60.',
    saved: 'Gespeichert', appearance: 'Darstellung', fontSize: 'Schriftgröße', fsS: 'Klein', fsM: 'Normal', fsL: 'Groß', auto: 'Automatisch', light: 'Hell', dark: 'Dunkel', language: 'Sprache',
    priceLbl: 'Preis', curLbl: 'Währung', curSub: 'Z. B. €, CHF, zł, kr, $ oder £. Gilt für alle Geräte.', limitLbl: 'Grenze', delayLbl: 'Verzögerung',
    plugName: 'Name der Steckdose', plugNameSub: 'Steht oben in der Kopfzeile und im Browser-Tab, z. B. „Stehlampe“. Leer lassen für den Gerätenamen.', nameSaved: 'Gespeichert.', nameReset: 'Zurück auf den Gerätenamen.',
    channelNames: 'Kanalnamen', channel: 'Kanal', ovlLimit: 'Überlastgrenze', device: 'Gerät', firmware: 'Firmware', ip: 'IP-Adresse',
    wifi: 'WLAN', signal: 'Signal', uptime: 'Laufzeit', calibration: 'Kalibrierung',
    apRow: 'Access Point', chn: 'Kanal', hwRow: 'Hardware',
    calIn: 'Kalibrierung eintragen', calInSub: 'Zeile „calib_coefficient0“ aus dem Sonoff-Backup einfügen. Die Werte bleiben auch nach Werkseinstellungen erhalten.', calOk: 'Übernommen.', calBad: 'Ungültig: Es werden 20 Zahlen erwartet.', calFile: 'Aus Backup-Datei lesen', calFileSub: 'Datei sonoff-backup/flash.bin im Ordner der Dose bei firmware-liberator (captures/devices/<MAC-Adresse>). Die Datei bleibt auf deinem Gerät, nur die Kalibrierzeile wird übertragen.', calNone: 'In dieser Datei keine Kalibrierung gefunden.', calMac: 'Ordner dieser Dose:', calFound: 'Gefunden. Prüfen und mit ✓ übernehmen.', calMany: 'Mehrere Kalibrierungen gefunden, bitte eine wählen:', txLbl: 'Sendeleistung', txHint: 'Bei schlechtem Empfang ausprobieren. Meist ist 20 dB am besten, manche Dosen laufen mit weniger (z. B. 15 oder 8.5 dB) stabiler. Wirkt sofort.',
    update: 'Firmware aktualisieren', chooseFile: 'Datei wählen (.bin)', upload: 'Hochladen', uploading: 'Lade hoch …', installing: 'Wird installiert … die Dose startet gleich neu.', restarting: 'Dose startet neu … warte auf Rückmeldung.', updOk: 'Update erfolgreich. Firmware jetzt: {v}. Seite lädt neu …', updSame: 'Dose neu gestartet, Firmware unverändert (gleiche Datei?). Seite lädt neu …', updNoChange: 'Update nicht übernommen. Die Dose läuft weiter mit der bisherigen Firmware.', updLost: 'Dose nach 90 s nicht erreichbar. Seite neu laden oder IP-Adresse prüfen.',
    uploadOk: 'Fertig. Die Dose startet neu.', uploadFail: 'Hochladen fehlgeschlagen.', restart: 'Neustart', safeMode: 'Sicherer Modus',
    factory: 'Werkseinstellungen', confirm: 'Wirklich?', yes: 'Ja', disconnected: 'Verbindung zur Dose getrennt …', loading: 'Lade …',
    min: 'min', polar: 'heute kein Auf- oder Untergang', at: 'um',
    watt: 'Watt', highLoad: 'Hohe Last', nearLimit: 'Kurz vor Grenze', of: 'von', total2: 'Gesamtleistung',
    riseFull: 'Sonnen&shy;aufgang', setFull: 'Sonnen&shy;untergang', fixedOff: 'Fester Versatz zum', exact: 'genau',
    after: 'min danach', before: 'min davor', todayLc: 'heute', offHint: 'Jeden Tag gleich, z. B. Licht immer 30 min nach Sonnenuntergang.',
    randTitle: 'Zufällige Abweichung', randHint: 'Jeden Tag anders, damit es nicht nach Zeitschaltuhr aussieht.',
    todayBetween: 'Heute zwischen', todayExactly: 'Heute genau um', earlierBtn: '5 Minuten früher', laterBtn: '5 Minuten später',
    numbers: 'Zahlen', autoName: 'Bei Koordinaten oder Gerätestandort wird der Ortsname automatisch nachgeschlagen.',
    stats: 'Statistik', last30: 'Letzte 30 Tage', avgDay: 'Ø pro Tag', peakToday: 'Spitze heute', at2: 'um',
    powerToday: 'Leistung heute', perDay: 'Verbrauch pro Tag', h24: '24 h', d30: '30 Tage', avg5: '5-Minuten-Mittel',
    overDl: 'über Tageslimit', price: 'Strompreis', priceSub: 'pro kWh in ganzen Einheiten, z. B. 0.321', counters: 'Zähler',
    sinceReset: 'Seit Reset', since: 'seit', histName: '30-Tage-Verlauf', totalDev: 'Gesamtzähler der Dose', readOnly: 'nur lesen',
    reset: 'Zurücksetzen', resetAll: 'Alles zurücksetzen', resetQ: 'wirklich zurücksetzen?', allCounters: 'Alle Zähler und Kosten',
    ago30: 'vor 30 Tagen', todayLbl: 'heute', automatik: 'Automatik', sbName: 'Standby-Killer', sbSub: 'Aus, wenn das Gerät nur noch im Standby ist',
    lessThan: 'Unter', longerThan: 'Länger als', now: 'Jetzt', offIn: 'schaltet ab in', sbArm: 'Greift erst, nachdem einmal mehr als die Grenze gemessen wurde.',
    dlName: 'Tageslimit', dlSub: 'Aus, wenn das Tagesbudget verbraucht ist', maxDay: 'Max. pro Tag', dlHint: 'Um Mitternacht beginnt ein neuer Tag. Von Hand einschalten geht trotzdem, dann bis Mitternacht.',
    dlReached: 'Limit erreicht', dlOverride: 'von Hand freigegeben bis Mitternacht', limitIn: 'Limit in ca.', standbyOff: 'Standby · aus in',
    qtTitle: 'Kurzzeit-Timer', qtHint: 'Lange auf den Watt-Knopf drücken öffnet diese Auswahl.', simTitle: 'Anwesenheit simulieren', simSub: 'Schaltet zufällig, als wäre jemand da', simOff: 'Aus', simVacOut: 'Urlaubsmodus: heute außerhalb des Zeitraums', simNowOn: 'Gerade an', simNowOff: 'Gerade in der Pause', simNext: 'nächstes Umschalten ca.', simNextWin: 'Nächstes Fenster ab', simNoWin: 'Heute ist kein Zeitfenster aktiv', simWindows: 'Zeitfenster', simAdd: 'Zeitfenster hinzufügen', simMax: 'Alle 4 Zeitfenster sind belegt.', simEdit: 'Zeitfenster bearbeiten', simNew: 'Neues Zeitfenster', simStart: 'Beginn', simEnd: 'Ende', simBeh: 'Verhalten im Fenster', simOnFrom: 'Kürzeste Laufzeit', simOnTo: 'Längste Laufzeit', simPauseFrom: 'Kürzeste Pause', simPauseTo: 'Längste Pause', simEndOff: 'Am Fensterende ausschalten', simVac: 'Nur im Urlaub', simVacSub: 'Nur zwischen den Daten aktiv', simFrom: 'Von', simTo: 'Bis', simBadOrder: 'Das Ende muss nach dem Beginn liegen.', simInfo: 'Läuft nur mit gültiger Uhrzeit. Die Dose zählt sie nach dem Start selbst weiter.', simNoDates: 'Bitte beide Daten eingeben.', simUntil: 'bis', simWinToday: 'Fenster heute', simBehSum: 'läuft {a}–{b} min · Pause {c}–{d} min', qtSub: 'Ausschalten oder Einschalten nach Zeit', qtMode1: 'Später aus', qtMode2: 'Jetzt ein, dann aus', qtGo: 'Timer starten', qtPre1: 'Die Steckdose schaltet um {t} Uhr aus (in {d})', qtPre2: 'Schaltet jetzt ein und um {t} Uhr wieder aus (in {d})', qtRun1: 'Schaltet aus in', qtRun2: 'Läuft noch', qtPlus5: '+5 min', ovlIn: 'Überlast · aus in', ovlDelay: 'Überlast-Verzögerung', ovlDelayHint: 'So lange darf die Leistung über der Grenze liegen, bevor abgeschaltet wird.', haTitle: 'Home Assistant', haConn: 'Verbindung', haTraffic: 'Datenverkehr', haApi: 'Über die ESPHome-API (verschlüsselt), kein MQTT.', haS: 'Höchstens alle', haW: 'Oder bei Änderung', haHint: 'Gilt nur für Home Assistant. Spannung und Strom werden mitgesendet, diese App bekommt weiter jede Sekunde einen Wert. 0 W = nur nach Zeit.', sbIdle: 'Auch abschalten, wenn das Gerät nie anläuft', sbIdleMin: 'Wartezeit', sbNever: 'nie angelaufen:', sbWait: 'wartet aufs Anlaufen', sbNeverOff: 'Nie angelaufen · aus in', sbIdleHint: 'Schaltet ab, wenn die Leistung nach dem Einschalten nie über die Grenze kommt.', qtOffIn: 'Aus in', qtOnFor: 'Ein für', qtCancel: 'Timer abbrechen',
    qtOwn: 'Eigene Dauer', qtBad: 'Wähle eine Dauer zwischen 1 Sekunde und 24 Stunden.', tomorrow: 'morgen', offOnly: 'Dose ist aus', qtRuns: 'läuft auf der Dose, auch wenn du die Seite schließt', costToday: 'Heute', cost30: '30 Tage', longPress: 'lange drücken für Kurzzeit-Timer',
  },
  en: {
    start: 'Start', plan: 'Schedule', sim: 'Simulation', log: 'Statistics', setup: 'Settings',
    on: 'On', off: 'Off', tog: 'Toggle', switchedOn: 'Switched on', switchedOff: 'Switched off',
    voltage: 'Voltage', current: 'Current', today: 'Today', total: 'Total',
    ovlTripped: 'Overload tripped', loadPct: 'Load', tripped: 'Tripped', ovlAt: 'at', ovlOk: 'Overload protection OK', limit: 'Limit', reOn: 'Switch on again',
    nextTimer: 'Next timer', noNext: 'No more switching today', sunToday: 'Sun today', setLoc: 'Set location',
    sunrise: 'Sunrise', sunset: 'Sunset', daylight: 'daylight', noLoc: 'Sun times need your location.',
    allTimers: 'All timers', active: 'active', paused: 'paused', allPaused: 'All timers paused', next: 'next',
    addTimer: 'Add timer', maxTimers: 'All 10 slots are in use.', editTimer: 'Edit timer', newTimer: 'New timer',
    action: 'Action', trigger: 'Trigger', time: 'Time', rise: 'Sunrise', set: 'Sunset', offset: 'Offset',
    todayAt: 'Today at', adapts: 'adjusts every day', weekdays: 'Weekdays',
    days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], daily: 'Daily', workdays: 'Mon–Fri', weekend: 'Weekend',
    random: 'Random', randOff: 'off', both: 'both', rdBoth: 'Both', rdLater: 'Later', rdEarlier: 'Earlier', later: 'later only', earlier: 'earlier only',
    between: 'Switches randomly each day between', and: 'and', exactly: 'Switches exactly at',
    channels: 'Applies to', all: 'All', none: 'None', save: 'Save', cancel: 'Cancel', del: 'Delete',
    confirmDel: 'Delete this timer?', needDay: 'Pick at least one weekday.', needCh: 'Pick at least one channel.',
    events: 'Events', live: 'Live log', fAll: 'All', fSw: 'Switching', fWarn: 'Warnings', fSys: 'System',
    noEvents: 'No events yet.', evHint: 'Last 30 events since start. Kept permanently in the Home Assistant logbook.',
    afterStart: 's after start', pause: 'Pause', resume: 'Resume', copy: 'Copy', copied: 'Copied to clipboard',
    liveNote: 'newest line at the bottom', waiting: 'Waiting for log lines …',
    lv: { D: 'Debug', I: 'Info', W: 'Warning', E: 'Error' },
    wzTitle: 'Welcome', wzText: 'This plug is not connected to your WiFi yet.', wzWifi: 'WiFi', wzNets: 'Networks nearby', wzScan: 'Scan networks',
    wzNone: 'No networks found. Type the name or tap “Scan networks”.', wzSsid: 'WiFi name', wzPass: 'WiFi password (empty = open network)', connected: 'connected',
    wzHa: 'Home Assistant', wzHaYes: 'With Home Assistant', wzHaNo: 'Without Home Assistant',
    wzHaYesTxt: 'After setup, Home Assistant has 30 minutes to find and add the plug. After that the connection is encrypted only.',
    wzHaNoTxt: 'The plug does not accept connections from Home Assistant and runs on its own (web app, timers). You can change this later under Setup.',
    wzPwHint: 'A web password is optional. You can set one later under Setup → Access. Without a password, anyone on your home network can control the plug and upload new firmware.',
    wzSave: 'Save and connect', wzNoSsid: 'Please enter the WiFi name.', wzPassLen: 'The WiFi password has at least 8 characters.',
    wzTest: 'Checking WiFi {ssid} …', wzTestTxt: 'The plug is testing the connection, this takes up to 40 seconds. Please stay on this page.',
    wzDone: 'Saved', wzDoneTxt: 'The plug restarts and connects to {ssid}.',
    wzDoneHint: 'Wait about 30 seconds until the plug has restarted, and connect your phone to your home WiFi again. Then the link works:',
    accTitle: 'Access and WiFi', pwTitle: 'Web password', pwOffTxt: 'not set (everything open on the home network)', pwOnTxt: 'active, user', pwYamlTxt: 'The access is fixed in the firmware.',
    pwHint: 'Optional. Without a password, anyone on the home network can control the plug and upload firmware. A password protects the web app, the upload and ESPHome OTA. firmware-liberator then asks for this password when flashing.',
    pwSet: 'Set password', pwChange: 'Change', pwRemove: 'Remove', pwRmAsk: 'Really remove the password?', pwUser: 'User name', pwNew: 'Password (8–64 characters)', pwRep: 'Repeat password',
    pwRule: 'User name: letters, digits, . _ -  ·  Password: 8–64 characters, no " and \\', pwMismatch: 'The two passwords differ.',
    pwSaved: 'Saved. The page reloads and the browser asks for user name and password.', pwRemoved: 'Password removed, the web app is open again.',
    haUse: 'Home Assistant', haReadyTxt: 'Ready to be added, {n} min left', haPairedTxt: 'Paired (encrypted)', haPairedConn: 'Connected (encrypted)', haOffTxt: 'Off: Home Assistant cannot connect',
    haClosedTxt: 'Time window over. Restart the plug, then add it in Home Assistant.', haOffBtn: 'Do not use Home Assistant', haOnBtn: 'Allow Home Assistant again',
    haAskOff: 'The pairing is deleted and the plug restarts.', haAskOn: 'The plug restarts, then you have 30 min to add it.', restarting: 'The plug is restarting …',
    wfTitle: 'WiFi', wfCur: 'Current', wfChange: 'Change WiFi', wfSlot: 'WiFi {n}', wfEmpty: 'empty', wfActive: 'connected', wfEdit: 'Edit', wfDel: 'Delete', wfDelQ: 'Delete WiFi 2?', wfSlotHint: 'If both WiFis are in range, the plug takes the one with better reception. If one fails, it switches to the other.', wfPassAgain: 'Please enter the password again.',
    btnHint: 'Button on the plug: hold 3–5 s = remove web password · 6–9 s = setup like new (erase WiFis) · 10 s = safe mode.',
    accHintT: 'Web password', accHint: 'You can protect the web app with a password (optional). Without one, everything stays open on the home network.', accSetup: 'Set up', later: 'Later',
    newVer: 'New version {v} available', newVerHow: 'Download the file and upload it here.', dl: 'Get', upToDate: 'Firmware is up to date',
    accRes: { wifi_bad: 'Could not connect to this WiFi. Check name and password and try again.', wifi2_ok: 'WiFi 2 saved, applies immediately.', wifi2_del: 'WiFi 2 deleted.', wifi2_same: 'WiFi 2 is the same as WiFi 1.', ok: 'Saved.', reset: 'Password removed.', yaml: 'The access is fixed in the firmware.', format: 'Incomplete input.', user: 'User name: 1–32 characters, letters, digits, . _ - only',
      pass: 'Password: 8–64 characters, no " and \\', ssid: 'WiFi name: 1–32 characters', wpass: 'WiFi password: 8–63 characters', wifi_try: 'Connecting … up to 30 s. If it works, the address may change.',
      wifi_ok: 'WiFi changed. If the page stops responding, look up the new address in your router.', wifi_fail: 'The new WiFi was not reachable. The plug is back on the previous WiFi.', restart: 'The plug is restarting …' },
    ev: { ha_paired: 'Paired with Home Assistant – restart', reset: 'Counter reset', ap_on: 'Hotspot opened (button)', ap_ext: 'Hotspot extended (button)', ap_off: 'Hotspot closed', acc_set: 'Web password set', acc_reset: 'Web password removed', ha_on: 'Home Assistant allowed', ha_off: 'Home Assistant blocked', wifi_set: 'WiFi changed', wifi_clear: 'WiFi erased (button)', cal_ok: 'Calibration entered', cal_bad: 'Calibration invalid (number count)', cal_del: 'Calibration copy deleted', wifi2_set: 'WiFi 2 saved', wifi2_del: 'WiFi 2 deleted', 
      on: 'Switched on', off: 'Switched off', ovl: 'Overload tripped', ovl_ack: 'Overload reset', boot: 'Restart',
      net_up: 'Network connected', net_down: 'Network lost', time: 'Time synchronised', tset: 'saved', tdel: 'deleted',
      loc: 'Location set', limit: 'Overload threshold changed', master_on: 'All timers enabled', master_off: 'All timers paused',
    },
    src: { restore: 'after start',  button: 'Button', ext: 'App / Home Assistant', overload: 'Overload', boot: 'Start', presence: 'Presence simulation' },
    plugSet: 'Plug', rsTitle: 'After power loss', rs: { RESTORE_DEFAULT_OFF: 'Last state, else off', RESTORE_DEFAULT_ON: 'Last state, else on', ALWAYS_OFF: 'Always off', ALWAYS_ON: 'Always on' },
    rsHint: 'Applies after power loss, update and restart. A tripped overload always stays off.', btnLock: 'Button lock', btnLockSub: 'The button does not switch the relay. Pressing 3× (hotspot) and long presses still work.',
    rst: { today: 'Today', hist: '30-day history', trip: 'Since reset', all: 'All counters', oh: 'Operating hours' },
    ohTitle: 'Operating hours', ohSub: 'Counts even without WiFi or clock', ohRelay: 'Relay on', ohRun: 'Device running', ohOver: 'above', ohThr: 'Counts from', ohRstN: 'Operating hours',
    mkTitle: 'Reading marks', mkSub: 'Pin a meter reading and evaluate the consumption since', mkAdd: 'Set mark', mkFull: 'All 10 marks used – delete an old one.', mkNone: 'No mark yet. Set one, e.g. at the start of a season.',
    mkNote: 'Note', mkNotePh: 'e.g. pool pump season 2026', mkVal: 'Meter reading', mkNow: 'Use current', mkHand: 'By hand', mkDate: 'Date', mkSave: 'Save', mkEdit: 'Edit mark', mkNew: 'New mark',
    mkUsed: 'Used', mkAvg: 'Avg per day', mkDays: 'days', mkAt: 'Reading', mkRun: 'Ran', mkDelQ: 'Delete mark?', mkDel: 'Delete', mkErrVal: 'Please enter a meter reading in kWh.', mkNoDate: 'no date', mkPriceNote: 'Costs at the current price', mkName: 'Mark',
    rr: { power: 'Power loss', sw: 'Restart / update', crash: 'Crash', brownout: 'Brownout', other: 'other reason' },
    location: 'Location', notSet: 'Not set', search: 'Search town or postcode', searchBtn: 'Search',
    searchHint: 'Uses OpenStreetMap through your browser. The plug itself needs no internet.',
    noResults: 'Nothing found.', searchFail: 'Search unavailable. Does your browser have internet?',
    useGps: 'Use this device\'s location', gpsFail: 'Browsers only share location over HTTPS. The plug runs on http://, so the request is usually blocked. Use the search or enter coordinates.',
    manual: 'Enter coordinates', lat: 'Latitude', lon: 'Longitude', badCoords: 'Enter valid coordinates, for example 51.95 and 11.60.',
    saved: 'Saved', appearance: 'Appearance', fontSize: 'Text size', fsS: 'Small', fsM: 'Normal', fsL: 'Large', auto: 'Auto', light: 'Light', dark: 'Dark', language: 'Language',
    priceLbl: 'Price', curLbl: 'Currency', curSub: 'E.g. €, CHF, zł, kr, $ or £. Applies to all devices.', limitLbl: 'Limit', delayLbl: 'Delay',
    plugName: 'Plug name', plugNameSub: 'Shown in the header and the browser tab, e.g. "Floor lamp". Leave empty for the device name.', nameSaved: 'Saved.', nameReset: 'Back to the device name.',
    channelNames: 'Channel names', channel: 'Channel', ovlLimit: 'Overload threshold', device: 'Device', firmware: 'Firmware', ip: 'IP address',
    wifi: 'WiFi', signal: 'Signal', uptime: 'Uptime', calibration: 'Calibration',
    apRow: 'Access point', chn: 'channel', hwRow: 'Hardware',
    calIn: 'Enter calibration', calInSub: 'Paste the “calib_coefficient0” line from the Sonoff backup. The values survive a factory reset.', calOk: 'Applied.', calBad: 'Invalid: 20 numbers expected.', calFile: 'Read from backup file', calFileSub: 'File sonoff-backup/flash.bin in the plug\'s firmware-liberator folder (captures/devices/<MAC address>). The file stays on your device, only the calibration line is sent.', calNone: 'No calibration found in this file.', calMac: 'Folder of this plug:', calFound: 'Found. Check it and apply with ✓.', calMany: 'Several calibrations found, please pick one:', txLbl: 'Transmit power', txHint: 'Try this with poor reception. 20 dB is usually best, some plugs run more stable with less (e.g. 15 or 8.5 dB). Takes effect immediately.',
    update: 'Update firmware', chooseFile: 'Choose file (.bin)', upload: 'Upload', uploading: 'Uploading …', installing: 'Installing … the plug restarts shortly.', restarting: 'Plug is restarting … waiting for it.', updOk: 'Update successful. Firmware now: {v}. Reloading …', updSame: 'Plug restarted, firmware unchanged (same file?). Reloading …', updNoChange: 'Update not applied. The plug keeps running the previous firmware.', updLost: 'Plug not reachable after 90 s. Reload the page or check the IP address.',
    uploadOk: 'Done. The plug restarts.', uploadFail: 'Upload failed.', restart: 'Restart', safeMode: 'Safe mode',
    factory: 'Factory reset', confirm: 'Are you sure?', yes: 'Yes', disconnected: 'Connection to the plug lost …', loading: 'Loading …',
    min: 'min', polar: 'no sunrise or sunset today', at: 'at',
    watt: 'Watt', highLoad: 'High load', nearLimit: 'Close to limit', of: 'of', total2: 'Total power',
    riseFull: 'Sunrise', setFull: 'Sunset', fixedOff: 'Fixed offset to', exact: 'exactly',
    after: 'min after', before: 'min before', todayLc: 'today', offHint: 'Same every day, e.g. light always 30 min after sunset.',
    randTitle: 'Random deviation', randHint: 'Different every day, so it does not look like a timer.',
    todayBetween: 'Today between', todayExactly: 'Today exactly at', earlierBtn: '5 minutes earlier', laterBtn: '5 minutes later',
    numbers: 'Numbers', autoName: 'For coordinates or device location the place name is looked up automatically.',
    stats: 'Statistics', last30: 'Last 30 days', avgDay: 'Avg per day', peakToday: 'Peak today', at2: 'at',
    powerToday: 'Power today', perDay: 'Energy per day', h24: '24 h', d30: '30 days', avg5: '5-minute average',
    overDl: 'above daily limit', price: 'Electricity price', priceSub: 'per kWh in whole units, e.g. 0.321', counters: 'Counters',
    sinceReset: 'Since reset', since: 'since', histName: '30-day history', totalDev: 'Lifetime counter', readOnly: 'read only',
    reset: 'Reset', resetAll: 'Reset everything', resetQ: 'really reset?', allCounters: 'All counters and costs',
    ago30: '30 days ago', todayLbl: 'today', automatik: 'Automation', sbName: 'Standby killer', sbSub: 'Off when the device is only on standby',
    lessThan: 'Below', longerThan: 'Longer than', now: 'Now', offIn: 'switches off in', sbArm: 'Only active after the threshold was exceeded once.',
    dlName: 'Daily limit', dlSub: 'Off when the daily budget is used up', maxDay: 'Max per day', dlHint: 'A new day starts at midnight. Switching on by hand still works, then until midnight.',
    dlReached: 'Limit reached', dlOverride: 'released by hand until midnight', limitIn: 'Limit in approx.', standbyOff: 'Standby · off in',
    qtTitle: 'Quick timer', qtHint: 'Long-press the watt button to open this.', simTitle: 'Simulate presence', simSub: 'Switches randomly, as if someone is home', simOff: 'Off', simVacOut: 'Vacation mode: today is outside the period', simNowOn: 'On now', simNowOff: 'In a pause', simNext: 'next change about', simNextWin: 'Next window from', simNoWin: 'No window is active today', simWindows: 'Time windows', simAdd: 'Add time window', simMax: 'All 4 time windows are used.', simEdit: 'Edit time window', simNew: 'New time window', simStart: 'Start', simEnd: 'End', simBeh: 'Behavior in the window', simOnFrom: 'Shortest run', simOnTo: 'Longest run', simPauseFrom: 'Shortest pause', simPauseTo: 'Longest pause', simEndOff: 'Switch off at window end', simVac: 'Vacation only', simVacSub: 'Active only between the dates', simFrom: 'From', simTo: 'To', simBadOrder: 'The end must be after the start.', simInfo: 'Runs only with a valid clock. The plug keeps counting on its own after startup.', simNoDates: 'Enter both dates.', simUntil: 'to', simWinToday: 'Window today', simBehSum: 'runs {a}–{b} min · pause {c}–{d} min', qtSub: 'Switch off or on after a time', qtMode1: 'Off later', qtMode2: 'On now, then off', qtGo: 'Start timer', qtPre1: 'The plug switches off at {t} (in {d})', qtPre2: 'Switches on now and off again at {t} (in {d})', qtRun1: 'Turns off in', qtRun2: 'On for another', qtPlus5: '+5 min', ovlIn: 'Overload · off in', ovlDelay: 'Overload delay', ovlDelayHint: 'How long the power may stay above the limit before switching off.', haTitle: 'Home Assistant', haConn: 'Connection', haTraffic: 'Data traffic', haApi: 'Via the ESPHome API (encrypted), no MQTT.', haS: 'At most every', haW: 'Or on change', haHint: 'Applies to Home Assistant only. Voltage and current are sent along; this app still gets a value every second. 0 W = time only.', sbIdle: 'Also switch off if the device never starts', sbIdleMin: 'Wait time', sbNever: 'never started:', sbWait: 'waiting for start', sbNeverOff: 'Never started · off in', sbIdleHint: 'Switches off if the power never exceeds the threshold after switching on.', qtOffIn: 'Off in', qtOnFor: 'On for', qtCancel: 'Cancel timer',
    qtOwn: 'Custom duration', qtBad: 'Pick a duration between 1 second and 24 hours.', tomorrow: 'tomorrow', offOnly: 'Plug is off', qtRuns: 'runs on the plug, even if you close the page', costToday: 'Today', cost30: '30 days', longPress: 'long-press for quick timer',
  },
};

// ---------- Helfer ----------
const ic = (n, s = 20) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const store = {
  get: (k, d) => { try { return localStorage.getItem('plug.' + k) ?? d; } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem('plug.' + k, v); } catch (e) { /* egal */ } },
};
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v, d) => (+v).toFixed(d);   // Dezimalpunkt, keine Tausendertrennung
const pad = (n) => String(n).padStart(2, '0');
const hm = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
const toMin = (s) => { const [a, b] = String(s).split(':'); return (+a || 0) * 60 + (+b || 0); };
const url = (id, action) => '/' + id.split('/').map(encodeURIComponent).join('/') + (action ? '/' + action : '');
const post = (id, action, params) => fetch(url(id, action) + (params ? '?' + new URLSearchParams(params) : ''), { method: 'POST' });
const g = (id) => document.getElementById(id);
// Inhalt nur ersetzen, wenn er sich wirklich geändert hat: sonst gehen Klicks verloren,
// die genau in einen Neuaufbau fallen. Gibt true zurück, wenn ersetzt wurde.
function patch(el, h) { if (typeof el === 'string') el = g(el); if (!el || el.__h === h) return false; el.innerHTML = h; el.__h = h; return true; }
const qa = (s, r = document) => r.querySelectorAll(s);

// Sonnenauf-/untergang (dieselbe Rechnung wie auf der Dose), lokale Minuten oder -1
function sunMin(rise, lat, lon, date = new Date()) {
  const R = Math.PI / 180, start = new Date(date.getFullYear(), 0, 0);
  const N = Math.floor((date - start) / 864e5), lngH = lon / 15;
  const t = N + ((rise ? 6 : 18) - lngH) / 24, M = 0.9856 * t - 3.289;
  const L = (M + 1.916 * Math.sin(M * R) + 0.02 * Math.sin(2 * M * R) + 282.634 + 360) % 360;
  let RA = (Math.atan(0.91764 * Math.tan(L * R)) / R + 360) % 360;
  RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
  const sd = 0.39782 * Math.sin(L * R), cd = Math.cos(Math.asin(sd));
  const ch = (Math.cos(90.833 * R) - sd * Math.sin(lat * R)) / (cd * Math.cos(lat * R));
  if (ch > 1 || ch < -1) return -1;
  const H = (rise ? 360 - Math.acos(ch) / R : Math.acos(ch) / R) / 15;
  const ut = ((H + RA - 0.06571 * t - 6.622 - lngH) % 24 + 48) % 24;
  return ((Math.round(ut * 60) - date.getTimezoneOffset()) % 1440 + 1440) % 1440;
}

// Timer-Text <-> Objekt: "en;aktion;modus;minute;versatz;tage;zufall;kanäle;richtung"
const parseT = (s) => {
  const p = String(s || '').split(';').map(Number);
  if ((p.length !== 8 && p.length !== 9) || p.some(isNaN)) return null;
  const [en, act, mode, min, off, days, rnd, mask, dir = 0] = p;
  return { en, act, mode, min, off, days, rnd, mask, dir };
};
const encT = (t) => [t.en, t.act, t.mode, t.min, t.off, t.days, t.rnd, t.mask, t.dir || 0].join(';');

// ---------- Zustand ----------
const E = {};
const SS = { get(k) { try { return sessionStorage.getItem('plug.' + k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem('plug.' + k, v); } catch (e) { /* privat */ } } };
let info = null, lang = 'de', tr = T.de, tab = SS.get('tab') || 'start', online = true;
let ed = null, edSlot = -1, edErr = '', delAsk = -1, addErr = '';
let logView = 'stat', evFilter = 'all', lvOn = { D: false, I: true, W: true, E: true }, livePaused = false;
const liveBuf = [];
const val = (id) => (id && E[id] ? E[id].value : undefined);
const stateTxt = (id) => (id && E[id] ? (E[id].state ?? E[id].value) : undefined);
const has = (id) => !!(id && E[id]);
const loc = () => { const la = +val(info?.e?.lat), lo = +val(info?.e?.lon); return (isFinite(la) && isFinite(lo) && !(la === 0 && lo === 0)) ? { la, lo } : null; };
const events = () => { try { return JSON.parse(val(info?.e?.log) || '[]'); } catch (e) { return []; } };
const isWarn = (e) => e[3] === 'ovl' || e[3] === 'net_down' || (e[3] === 'boot' && (e[4] === 'crash' || e[4] === 'brownout'));

// ---------- Aussehen ----------
const css = `
:root{--bg:#f6f4ff;--card:#fff;--card2:#f1eff8;--tx:#1b1830;--tx2:#555070;--tx3:#6c6785;--bd:#e7e3f3;--ac:#6d4aff;--acbg:#efeaff;--sun:#f59e0b;--sunbg:#fff4dc;--set:#f97362;--setbg:#ffece9;--on:#16a34a;--onbg:#e3f8ea;--off:#e5484d;--offbg:#ffecec;--tog:#0ea5e9;--togbg:#e3f5fd;--vio:#d946ef;--viobg:#fbe8fe;--gold:#c99212;--goldbg:#fdf3d0;--or:#f97316;--orbg:#ffedd5;--sw:#d6d1e6;color-scheme:light}
:root.dark{--bg:#14121f;--card:#1e1b2e;--card2:#2a2640;--tx:#f2f0fa;--tx2:#c6c1db;--tx3:#a7a1c0;--bd:#332e4a;--ac:#9f8bff;--acbg:#2c2550;--sun:#fbbf24;--sunbg:#3a2e12;--set:#ff8f80;--setbg:#3d2120;--on:#4ade80;--onbg:#173322;--off:#ff7a7f;--offbg:#3d1d20;--tog:#5cc8f5;--togbg:#12303d;--vio:#ec7bf8;--viobg:#3a1c40;--gold:#f0c24b;--goldbg:#3a3012;--or:#fb923c;--orbg:#3a2412;--sw:#3e3858;color-scheme:dark}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--tx);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}
esp-app{display:none}.i{display:block;flex:none}
#app{max-width:560px;margin:0 auto;min-height:100vh}
header{display:flex;align-items:center;gap:10px;padding:16px 16px 4px}header .t{flex:1;min-width:0}
header .n{font-weight:600;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}header .s{font-size:13px;color:var(--tx3);display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:4px}header .hp{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:99px;background:var(--bd);font-size:12px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}header .hp.sig{font-weight:600}
main{padding:0 16px 100px}
nav{position:fixed;bottom:0;left:0;right:0;background:var(--card);border-top:1px solid var(--bd);z-index:5;padding-bottom:env(safe-area-inset-bottom)}
nav .in{display:flex;max-width:560px;margin:0 auto}
nav button{flex:1;min-width:0;background:none;border:0;color:var(--tx3);padding:8px 0 10px;font:inherit;font-size:13px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;position:relative}
nav button .w{width:46px;height:30px;border-radius:14px;display:flex;align-items:center;justify-content:center}
nav button.a{color:var(--ac);font-weight:600}nav button.a .w{background:var(--acbg)}
nav .dot{position:absolute;top:6px;left:calc(50% + 9px);width:9px;height:9px;border-radius:50%;background:var(--off);border:2px solid var(--card)}
@media (max-width:359px){nav button .l{display:none}}
@media (max-width:419px){.tile.sunic{display:none}}
.card{background:var(--card);border:1px solid var(--bd);border-radius:20px;padding:14px 16px;margin-top:12px}
.row{display:flex;align-items:center;gap:12px}.grow{flex:1;min-width:0}
.tile{width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;flex:none}
.tile.s{width:34px;height:34px;border-radius:11px}
.klim{display:flex;align-items:center;gap:10px;width:100%;max-width:340px;margin:12px auto 0;background:var(--card2);border:0;border-radius:16px;padding:10px 14px;color:var(--tx);font:inherit;cursor:pointer;text-align:left}
.klim:active{transform:scale(.98)}.klim_l{display:block;font-size:13px;color:var(--tx2)}.klim_v{display:block;font-size:20px;font-weight:700}
.klim_bar{max-width:340px;margin:8px auto 0;height:6px;border-radius:6px;background:var(--card2);overflow:hidden}.klim_bar>div{height:100%;width:0;border-radius:6px;transition:width .4s,background .4s}
.card.hc{padding-top:0;overflow:hidden}
.hd{margin:0 -16px 12px;padding:12px 16px;background:color-mix(in srgb,var(--k) 15%,var(--card));border-bottom:1px solid color-mix(in srgb,var(--k) 30%,var(--card))}
.hd:last-child{margin-bottom:-14px;border-bottom:0}
.hd .tile{background:var(--k)!important;color:#fff!important}:root.dark .hd .tile{color:var(--bg)!important}
.hd .hdt{font-size:16px;font-weight:700}
.btn{background:var(--card2);color:var(--tx);border:0;border-radius:13px;padding:10px 14px;font:inherit;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.btn.p{background:var(--ac);color:#fff;font-weight:600}.btn.d{background:var(--off);color:#fff}.btn.w{width:100%}.btn.sm{padding:6px 12px;font-size:13px;border-radius:20px}
.ib{width:36px;height:36px;padding:0;border-radius:12px;flex:none;color:var(--tx2)}
.chip{background:var(--card2);border:1.5px solid transparent;color:var(--tx2);border-radius:14px;padding:9px 4px;font:inherit;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;min-width:0}
.chip.a{background:var(--acbg);border-color:var(--ac);color:var(--ac);font-weight:600}
.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.g7{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
.lbl{font-size:13px;color:var(--tx2);margin:16px 0 8px;display:flex;align-items:center;gap:6px}
.sub{font-size:14px;color:var(--tx2)}.mut{font-size:13px;color:var(--tx3)}.err{font-size:14px;color:var(--off);margin-top:8px}
.pill{font-size:13px;padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:3px;font-weight:500;white-space:nowrap}
.met{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:12px}.met .k{font-size:13px;color:var(--tx2);margin-top:8px}.met .v{font-size:19px;font-weight:600}
.pw{width:84px;height:84px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none;transition:background .2s,box-shadow .2s}
.pw.sm{width:52px;height:52px}
.sw{width:46px;height:26px;border-radius:13px;background:var(--sw);position:relative;cursor:pointer;flex:none;border:0;padding:0}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}
.sw.a{background:var(--ac)}.sw.a::after{left:23px}
.li{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--bd)}.li:last-child{border-bottom:0}.li.go{cursor:pointer}
.banner{border-radius:14px;padding:11px 13px;margin-top:10px;display:flex;gap:10px;align-items:center;font-size:14px}
input[type=text],input[type=password],input[type=number],input[type=time],input[type=date]{background:var(--card2);color:var(--tx);border:1.5px solid transparent;border-radius:13px;height:42px;padding:0 12px;font:inherit;width:100%;min-width:0;outline:none}
input:focus{border-color:var(--ac)}input[type=range]{width:100%;accent-color:var(--ac)}
.res{padding:10px 0;border-bottom:1px solid var(--bd);cursor:pointer;font-size:14px;display:flex;gap:8px;align-items:flex-start}.res:last-child{border-bottom:0}
.seg{display:grid;grid-template-columns:repeat(2,1fr);background:var(--card2);border-radius:15px;padding:4px;gap:4px;margin-top:12px}
.seg button{border:0;background:transparent;border-radius:12px;padding:9px;font:inherit;font-size:14px;color:var(--tx2);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
.seg button.a{background:var(--card);color:var(--ac);font-weight:600}
.logbox{font:11.5px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;background:#14121f;color:#d8d4ea;border-radius:14px;padding:10px 12px;height:55vh;overflow:auto;margin-top:10px;white-space:pre-wrap;word-break:break-word}
.hero{border:2px solid var(--bd);border-radius:24px;padding:14px 10px 16px;text-align:center;transition:border-color .4s;margin-top:12px;background:var(--card)}
.ring{position:relative;margin:0 auto;width:250px;height:236px}.ring>svg{position:absolute;left:0;top:0}
@media (max-width:360px){.ring{transform:scale(.88);transform-origin:top center;margin-bottom:-28px}}
@media (max-width:320px){.ring{transform:scale(.76);margin-bottom:-57px}}
.knob{position:absolute;left:50px;top:50px;width:150px;height:150px;border-radius:9999px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;transition:background .4s,box-shadow .4s,transform .12s ease;outline:none}
.knob.tap{cursor:pointer}.knob.press{transform:scale(.93)}.knob:focus-visible{box-shadow:0 0 0 3px var(--ac)!important}
.tn{font-variant-numeric:tabular-nums}
.step{display:flex;align-items:center;gap:8px;background:var(--card2);border-radius:9999px;padding:4px}
.step button{width:40px;height:40px;border-radius:9999px;border:0;background:var(--card);color:var(--ac);font-size:22px;cursor:pointer;font-family:inherit}
.chip.col{flex-direction:column;gap:3px;line-height:1.15;padding:8px 2px;font-size:13px}
.val{display:inline-flex;align-items:center;gap:4px;background:var(--card2);border-radius:9999px;padding:4px;max-width:100%}
.vrow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}.vrow .lbl{margin:0;flex:1;min-width:0}.vrow .val{flex:none}
.val .b{width:38px;height:38px;border-radius:9999px;background:var(--card);color:var(--ac);display:flex;align-items:center;justify-content:center;font-size:21px;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;border:0;font-family:inherit}
.val input{flex:none;min-width:0;border:0;background:transparent;text-align:right;font:inherit;font-size:18px;font-weight:600;color:var(--tx);font-variant-numeric:tabular-nums;height:38px;border-radius:9999px;outline:none;padding:0 4px;box-sizing:content-box}
.val input:focus{background:var(--card);box-shadow:0 0 0 2px var(--ac)}
.val .u{font-size:14px;color:var(--tx2);padding:0 8px 0 0;white-space:nowrap}
.bar{height:7px;border-radius:4px;background:var(--card2);overflow:hidden}.bar>div{height:100%;border-radius:4px;transition:width .4s}
.coin{position:absolute;right:3px;bottom:0;width:13px;height:13px;border-radius:50%;background:#d4a017;color:#fff;font-size:8px;font-weight:700;display:flex;align-items:center;justify-content:center}
.hl{animation:hl 1.6s ease}.grp{border-left:3px solid var(--gc);padding-left:12px;margin-top:20px}.grp:first-child{margin-top:6px}.grph{font-weight:700;font-size:15.5px;color:var(--gc);display:flex;gap:8px;align-items:center;margin-bottom:2px}.spin{display:inline-flex;animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}@keyframes hl{0%,40%{box-shadow:0 0 0 3px var(--ac)}100%{box-shadow:0 0 0 0 transparent}}
`;
// Schriftgröße: Wahl im Setup (s/m/l) × Faktor für große Fenster (Laptop/PC)
const FS = { s: 0.9, m: 1, l: 1.15 };
function applyZoom() {
  const k = FS[store.get('fs', 'm')] || 1, wide = window.innerWidth >= 900 ? 1.2 : 1;
  document.body.style.zoom = String(Math.round(k * wide * 100) / 100);
}
function applyTheme() {
  const m = store.get('theme', 'auto');
  const dark = m === 'dark' || (m === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

// ---------- Rahmen ----------
function shell() {
  document.title = dispName(); setFavicon();
  document.body.innerHTML = `<style>${css}</style><div id="app">
  <header><div class="tile" style="background:var(--acbg);color:var(--ac)">${ic('plug-connected', 22)}</div>
  <div class="t"><div class="n" id="hname"></div><div class="s" id="hsub"></div></div>
  <button class="btn ib" id="blang" aria-label="${tr.language}" style="font-size:13px;font-weight:700"></button>
  <button class="btn ib" id="btheme" aria-label="${tr.appearance}"></button></header>
  <div id="conn"></div><main id="main"></main><nav><div class="in" id="nav"></div></nav></div>`;
  g('blang').onclick = () => setLang(lang === 'de' ? 'en' : 'de');
  g('btheme').onclick = () => { store.set('theme', document.documentElement.classList.contains('dark') ? 'light' : 'dark'); applyTheme(); head(); if (tab === 'setup') view(); };
  head(); navBar(); view();
}
function setLang(l) { lang = l; tr = T[l]; store.set('lang', l); shell(); }
function head() {
  if (!g('hname')) return;
  patch('hname', esc(dispName())); document.title = dispName();
  const ip = stateTxt(info?.e?.ip), rssi = val(info?.e?.wifi);
  // Pillen: Signal (Balken und Farbe nach Stärke), IP, Gerätename, Version
  const pill = (i, t, st = '') => `<span class="hp"${st ? ` style="${st}"` : ''}>${ic(i, 13)}${t}</span>`;
  let sig = '';
  if (rssi !== undefined) {
    const r = Math.round(rssi), bars = r >= -55 ? 5 : r >= -65 ? 4 : r >= -72 ? 3 : r >= -80 ? 2 : 1;
    const col = r >= -65 ? 'on' : r >= -75 ? 'sun' : 'off';
    sig = `<span class="hp sig" style="background:var(--${col}bg);color:var(--${col})" title="${tr.signal}">${ic('antenna-bars-' + bars, 15)}${r} dBm</span>`;
  }
  patch('hsub', sig + (ip ? pill('network', esc(ip)) : '') + (info?.host ? pill('plug', esc(info.host)) : '') + (info?.v ? pill('tag', 'v' + esc(info.v)) : ''));
  patch('blang', lang.toUpperCase());
  patch('btheme', ic(document.documentElement.classList.contains('dark') ? 'sun' : 'moon-stars'));
  patch('conn', online ? '' : `<div class="banner" style="background:var(--sunbg);color:var(--sun);margin:6px 16px 0">${ic('wifi-off')} ${tr.disconnected}</div>`);
}
function warnDot() {
  const ev = events(); if (!ev.length) return false;
  const maxSeq = ev[ev.length - 1][0], seenTs = +store.get('seenTs', 0), seenSeq = +store.get('seen', 0);
  const rebooted = maxSeq < seenSeq;   // Nummern beginnen nach einem Neustart neu
  return ev.some((e) => isWarn(e) && (e[1] ? e[1] > seenTs : (rebooted || e[0] > seenSeq)));
}
function markSeen() {
  const ev = events(); if (!ev.length) return;
  store.set('seen', ev[ev.length - 1][0]);
  store.set('seenTs', Math.max(+store.get('seenTs', 0), ...ev.map((e) => e[1] || 0)));
}
function navBar() {
  if (AC() && (!ainfo() || wizard())) { patch('nav', ''); return; }
  const tabs = [['start', 'bolt', tr.start]];
  if (info?.f?.timer) tabs.push(['plan', 'calendar-time', tr.plan]);
  if (info?.f?.presence && pres()?.tv) tabs.push(['sim', 'home-shield', tr.sim]);
  if (info?.e?.log || info?.f?.energy) tabs.push(['log', 'pig-money', tr.log]);
  tabs.push(['setup', 'settings', tr.setup]);
  if (info && !tabs.some((t) => t[0] === tab)) tab = 'start';
  if (tab === 'log') markSeen();
  const dot = warnDot();
  if (patch('nav', tabs.map(([k, i, l]) => `<button class="${tab === k ? 'a' : ''}" data-tab="${k}" aria-label="${l}"><span class="w">${ic(i, 23)}</span><span class="l">${l}</span>${k === 'log' && dot && tab !== 'log' ? '<span class="dot"></span>' : ''}</button>`).join('')))
    qa('[data-tab]', g('nav')).forEach((b) => (b.onclick = () => go(b.dataset.tab)));
}
function go(t, target, focusId) {
  tab = t; ed = null; delAsk = -1; addErr = ''; swEd = null; swDel = -1; SS.set('tab', t); SS.set('y', 0);
  navBar(); view(); window.scrollTo(0, 0);
  if (target) {
    const el = g(target);
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('hl'); setTimeout(() => el.classList.remove('hl'), 1700); }
    if (focusId && g(focusId)) setTimeout(() => g(focusId).focus({ preventScroll: true }), 350);
  }
}
// Tab-Symbol: Steckdose wie die Kachel unter Setup → Steckdose (hellblau)
function setFavicon() {
  if (document.querySelector('link[data-plug-icon]')) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#e3f5fd"/><g transform="translate(5 5) scale(2.25)" fill="none" stroke="#0ea5e9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONS.plug}</g></svg>`;
  const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml'; l.dataset.plugIcon = '1';
  l.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  document.querySelectorAll('link[rel~="icon"]').forEach((x) => x.remove()); document.head.appendChild(l);
}
function view() {
  const m = g('main'); if (!m) return;
  if (!info) { m.innerHTML = `<div class="card mut">${tr.loading}</div>`; return; }
  curMode = modeNow();
  if (AC() && !ainfo()) { m.innerHTML = `<div class="card mut">${tr.loading}</div>`; return; }
  if (wizard()) { m.innerHTML = vWizard(); bindWizard(); return; }
  m.innerHTML = tab === 'start' ? vStart() : tab === 'plan' ? vPlan() : tab === 'sim' ? vSim() : tab === 'log' ? vLog() : vSetup();
  bind(); refresh();
}
function refresh() {
  head();
  const put = (id, h) => patch(id, h);
  if (wizard()) { if (!wf.state && patch('wznets', netsHtml('wz'))) bindNets('wz'); return; }
  if (tab === 'start') { if (!g('herocard') || ring.hasP !== has(info.e.power)) { buildHero(); renderQt(); } updHero(); put('chs', chCards()); put('mets', metrics()); put('sunrow', sunRow()); put('hstat', homeStatus()); put('acchint', AC() ? accHint() : ''); updHomeVals(); }
  if (tab === 'plan') {
    put('sun', sunCard()); put('master', masterCard()); put('tlist', timerList());
    if (EN()) { qa('[data-asw]').forEach((b) => { const on = !!val(ASW(b.dataset.asw)); b.classList.toggle('a', on); b.setAttribute('aria-checked', on); }); updAuto(); }
  }
  if (tab === 'sim') updSim();
  if (tab === 'log' && logView === 'ev') put('evlist', evList());
  if (tab === 'log' && logView === 'stat') updStat();
  if (tab === 'setup') { updPlugSet(); if (AC()) updAccess(); qa('[data-v]').forEach((el) => { el.innerHTML = dynVal(el.dataset.v); }); syncVal('olv', val(info.e.overload_limit)); if (g('odl')) syncVal('odl', val(info.e.overload_delay)); if (g('wtx')) syncVal('wtx', val(info.e.wifi_tx)); if (g('has')) { syncVal('has', val(info.e.ha_s)); syncVal('haw', val(info.e.ha_w)); } }
  bindDyn();
}

// ---------- Werteingabe: Zahl antippen und tippen, oder −/+ (gedrückt halten = schneller) ----------
function valIn(id, v, unit, dec) {
  return `<div class="val"><button class="b" data-vi="${id}" data-d="-1" aria-label="−">−</button><input id="${id}" inputmode="decimal" maxlength="7" style="width:${dec ? 6 : 5}ch" value="${isFinite(v) ? (+v).toFixed(dec) : ''}"><span class="u">${unit}</span><button class="b" data-vi="${id}" data-d="1" aria-label="+">+</button></div>`;
}
// opts: {min, max, step, dec, entity, onSet(v)}
const VI = {};
function bindVal(id, opts) {
  const inp = g(id); if (!inp) return;
  VI[id] = { ...opts, cur: parseFloat(inp.value), tmr: 0, busy: 0 };
  const o = VI[id];
  const show = () => { inp.value = isFinite(o.cur) ? o.cur.toFixed(o.dec) : ''; o.onShow && o.onShow(o.cur); };
  const commit = () => { clearTimeout(o.tmr); o.tmr = setTimeout(() => { o.busy = Date.now() + 2500; if (o.entity) post(o.entity, 'set', { value: o.cur }); o.onSet && o.onSet(o.cur); }, 800); };
  const setV = (v) => { if (!isFinite(v)) { show(); return; } const f = Math.pow(10, o.dec); o.cur = Math.max(o.min, Math.min(o.max, Math.round(v * f) / f)); o.busy = Date.now() + 4000; show(); commit(); };
  o.set = setV;
  inp.onchange = () => setV(parseFloat(String(inp.value).replace(',', '.')));
  inp.onkeydown = (e) => { if (e.key === 'Enter') inp.blur(); };
  qa(`[data-vi="${id}"]`).forEach((b) => {
    const d = +b.dataset.d; let rep = 0, n = 0;
    const stop = () => { clearTimeout(rep); clearInterval(rep); rep = 0; };
    b.onpointerdown = (e) => {
      e.preventDefault(); n = 0; setV((isFinite(o.cur) ? o.cur : o.min) + d * o.step);
      rep = setTimeout(() => { rep = setInterval(() => { n++; setV(o.cur + d * o.step * (n > 25 ? 10 : n > 10 ? 5 : 1)); }, 90); }, 420);
    };
    b.onpointerup = stop; b.onpointerleave = stop; b.onpointercancel = stop;
    b.onclick = (e) => e.preventDefault();
  });
}
// Wert eines Eingabefelds von außen aktualisieren, außer der Nutzer tippt gerade
function syncVal(id, v) {
  const o = VI[id], inp = g(id);
  if (!o || !inp || document.activeElement === inp || Date.now() < o.busy || !isFinite(+v)) return;
  if (Math.abs(+v - o.cur) > 1e-9) { o.cur = +v; inp.value = o.cur.toFixed(o.dec); o.onShow && o.onShow(o.cur); }
}
const EN = () => info?.f?.energy;
let statsAt = 0;
const stats = () => { try { return JSON.parse(val(EN()?.stats) || 'null'); } catch (e) { return null; } };
const curve = () => { try { return JSON.parse(val(EN()?.curve) || '[]'); } catch (e) { return []; } };
const CUR = () => { const c = EN()?.cur && stateTxt(EN().cur); return c && c.trim() ? c.trim() : '€'; };
const eur = (v) => { const c = CUR(), n = num(v, 2); return /^[$£¥]/.test(c) ? c + n : n + ' ' + c; };   // $ und £ vorne, sonst hinten
const mmss = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h}:${pad(m)}:${pad(x)}` : `${m}:${pad(x)}`; };
const dur = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.ceil(s % 3600 / 60); return h ? `${h} h ${m} min` : `${m} min`; };
// Restzeiten zwischen den Updates der Dose weiterzählen
const liveLeft = (k) => { const st = stats(); if (!st || st[k] < 0) return -1; return st[k] - (Date.now() - statsAt) / 1000; };

// ---------- Zugang, WLAN, Home Assistant (nur im fertigen Image) ----------
const AC = () => info?.f?.access;
const ainfo = () => { try { return JSON.parse(val(AC()?.info) || 'null'); } catch (e) { return null; } };
const wizard = () => { if (wf.state) return true; const a = AC() && ainfo(); return !!a && !a.ok; };   // bis die Einrichtung durch ist   // noch nie mit einem WLAN verbunden
const accMode = (a) => (a.acc === 'yaml' ? 'yaml' : String(a.acc).startsWith('on:') ? 'on' : 'off');
const accUser = (a) => (String(a.acc).startsWith('on:') ? String(a.acc).slice(3) : '');
let curMode = '';
const modeNow = () => (!AC() ? 'app' : !ainfo() ? 'load' : wizard() ? 'wiz' : 'app');
const wf = { ha: 1, state: '', ssid: '', busy: false, tmr: 0 };   // state: '' | 'test' | 'done'
const aco = { pw: false, rm: false, ha: false, wf: false, slot: 1, w2del: false, note: '', wfnote: '', pwnote: '' };   // wf: Formular offen für WLAN slot
let accMsgInit, accWait = '';
function netList() {
  const m = new Map();
  String(val(AC()?.wifi_nets) || '').split('\n').forEach((z) => { const r = z.match(/^(.*): (-?\d+) ?dB/); if (!r || !r[1]) return; const n = r[1], v = +r[2]; if (!m.has(n) || m.get(n) < v) m.set(n, v); });
  return [...m].sort((x, y) => y[1] - x[1]);
}
function netsHtml(p) {
  const L = netList(), cur = stateTxt(info?.e?.ssid);
  return `<div class="lbl">${ic('wifi', 14)} ${tr.wzNets}</div>` + (L.length
    ? `<div>${L.map(([n, v]) => `<button class="chip" data-net="${esc(n)}" data-p="${p}" style="width:100%;justify-content:space-between;padding:10px 14px;margin-top:6px"><span>${ic('wifi', 15)} ${esc(n)}</span><span class="mut tn">${Math.round(v)} dBm${n === cur ? ' · ' + tr.connected : ''}</span></button>`).join('')}</div>`
    : `<div class="mut">${tr.wzNone}</div>`)
    + (has(AC()?.wifi_scan) ? `<button class="btn w" data-scan="1" style="margin-top:8px">${ic('refresh', 16)} ${tr.wzScan}</button>` : '');
}
function wifiFields(p) {
  return `<div id="${p}nets">${netsHtml(p)}</div>
  <div class="lbl">${ic('pencil', 14)} ${tr.wzSsid}</div><input type="text" id="${p}ssid" maxlength="32" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(wf.ssid)}">
  <div class="lbl">${ic('key', 14)} ${tr.wzPass}</div><input type="password" id="${p}pass" maxlength="63" autocomplete="new-password">`;
}
function bindNets(p) {
  qa(`#${p}nets [data-net]`).forEach((b) => (b.onclick = () => { g(p + 'ssid').value = b.dataset.net; wf.ssid = b.dataset.net; g(p + 'pass').focus(); }));
  qa(`#${p}nets [data-scan]`).forEach((b) => (b.onclick = () => post(AC().wifi_scan, 'press')));
}
const haTxt = (a) => (a.use ? tr.wzHaYesTxt : tr.wzHaNoTxt);
function vWizard() {
  const a = ainfo();
  const ss = '<b>' + esc(wf.ssid) + '</b>';
  const lnk = (h) => `<a class="btn w" href="http://${esc(h)}/" target="_blank" rel="noopener" style="margin-top:8px;white-space:nowrap;gap:8px;text-decoration:none">${ic('link', 18)}<span style="font-family:monospace;font-size:16px">${esc(h)}</span>${ic('external-link', 16)}</a>`;
  if (wf.state === 'test') {
    return `<div class="card" style="text-align:center"><div class="tile" style="margin:6px auto;background:var(--acbg);color:var(--ac)"><span class="spin">${ic('loader-2', 24)}</span></div>
    <div style="font-size:20px;font-weight:700;margin-top:8px">${tr.wzTest.replace('{ssid}', ss)}</div>
    <p class="mut" style="margin-top:8px">${tr.wzTestTxt}</p></div>`;
  }
  if (wf.state === 'done') {
    return `<div class="card" style="text-align:center"><div class="tile" style="margin:6px auto;background:var(--onbg);color:var(--on)">${ic('check', 24)}</div>
    <div style="font-size:20px;font-weight:700;margin-top:8px">${tr.wzDone}</div>
    <p class="mut" style="margin-top:8px">${tr.wzDoneTxt.replace('{ssid}', ss)}</p>
    <p class="mut" style="margin-top:12px;text-align:left">${tr.wzDoneHint}</p>
    ${a && a.name ? lnk(a.name + '.local') : ''}</div>`;
  }
  return `<div class="card"><div class="row" style="gap:12px"><div class="tile" style="background:var(--acbg);color:var(--ac)">${ic('plug-connected', 22)}</div>
    <div class="grow"><div style="font-size:19px;font-weight:700">${tr.wzTitle}</div><div class="mut">${tr.wzText}</div></div></div></div>
  <div class="card" id="wzwifi"><div class="row" style="gap:10px"><div class="tile s" style="background:var(--acbg);color:var(--ac)">${ic('wifi', 18)}</div><span class="grow" style="font-weight:600">${tr.wzWifi}</span></div>${wifiFields('wz')}</div>
  <div class="card"><div class="row" style="gap:10px"><div class="tile s" style="background:var(--vbg, var(--acbg));color:var(--vio, var(--ac))">${ic('home', 18)}</div><span class="grow" style="font-weight:600">${tr.wzHa}</span></div>
    <div class="g2" style="margin-top:12px"><button class="chip ${wf.ha ? 'a' : ''}" data-wzha="1">${tr.wzHaYes}</button><button class="chip ${wf.ha ? '' : 'a'}" data-wzha="0">${tr.wzHaNo}</button></div>
    <div class="mut row" style="gap:5px;margin-top:10px;align-items:flex-start" id="wzhatxt">${ic('info-circle', 14)}<span>${wf.ha ? tr.wzHaYesTxt : tr.wzHaNoTxt}</span></div></div>
  <div class="card mut row" style="gap:8px;align-items:flex-start">${ic('shield-lock', 16)}<span>${tr.wzPwHint}</span></div>
  <div class="err" id="wzerr" style="margin-top:10px"></div>
  <button class="btn p w" id="wzgo" style="margin-top:8px">${ic('check', 18)} ${tr.wzSave}</button>`;
}
function bindWizard() {
  bindNets('wz');
  g('wzssid') && (g('wzssid').oninput = (e) => { wf.ssid = e.target.value; });
  qa('[data-wzha]').forEach((b) => (b.onclick = () => { wf.ha = +b.dataset.wzha; qa('[data-wzha]').forEach((x) => x.classList.toggle('a', +x.dataset.wzha === wf.ha)); patch('wzhatxt', `${ic('info-circle', 14)}<span>${wf.ha ? tr.wzHaYesTxt : tr.wzHaNoTxt}</span>`); }));
  if (g('wzgo')) g('wzgo').onclick = async () => {
    const ssid = g('wzssid').value.trim(), pass = g('wzpass').value, er = g('wzerr'), a = ainfo();
    if (!ssid) { er.textContent = tr.wzNoSsid; return; }
    if (pass && pass.length < 8) { er.textContent = tr.wzPassLen; return; }
    er.textContent = ''; wf.ssid = ssid; g('wzgo').disabled = true;
    try {
      if (!!wf.ha !== !!a.use) await post(AC().ha_use, wf.ha ? 'turn_on' : 'turn_off');
      accWait = 'wifi'; await post(AC().wifi_set, 'set', { value: ssid + '\n' + pass });
    } catch (e) { er.textContent = tr.disconnected; g('wzgo').disabled = false; }
  };
}
// Rückmeldung des ESP ("<ms>|code"); der erste Wert nach dem Laden ist alt und wird ignoriert
function onAccMsg(v) {
  if (accMsgInit === undefined) { accMsgInit = v; return; }
  if (v === accMsgInit) return;
  accMsgInit = v;
  const parts = String(v).split('|'), code = parts[1] || '';
  const txt = tr.accRes[code] || code;
  // Ersteinrichtung: Die Dose testet das WLAN. Falsches Passwort -> "wifi_bad", zurück ins Formular.
  // Klappt es, startet sie neu und das Ersatz-WLAN verschwindet: Verbindung 8 s weg (oder 45 s ohne Meldung) = Erfolg.
  if (wizard() && code === 'wifi_bad') { clearInterval(wf.tmr); wf.state = ''; view(); if (g('wzerr')) g('wzerr').textContent = txt; return; }
  if (wizard() && wf.state !== 'done') {
    if (code === 'wifi_first') {
      wf.state = 'test'; view(); clearInterval(wf.tmr);
      const t0 = Date.now(); let off = 0;
      wf.tmr = setInterval(() => {
        if (wf.state !== 'test') { clearInterval(wf.tmr); return; }
        off = online ? 0 : off || Date.now();
        if ((off && Date.now() - off > 8000) || Date.now() - t0 > 45000) { clearInterval(wf.tmr); wf.state = 'done'; view(); }
      }, 500);
    } else if (g('wzerr')) { g('wzerr').textContent = txt; if (g('wzgo')) g('wzgo').disabled = false; }
    return;
  }
  if (code === 'ok' && accWait === 'pw') { aco.pw = false; aco.pwnote = tr.pwSaved; accWait = ''; updAccess(true); setTimeout(() => location.reload(), 1500); return; }
  if (code === 'reset') { aco.rm = false; aco.pw = false; aco.pwnote = tr.pwRemoved; }
  else if (['yaml', 'format', 'user', 'pass'].includes(code)) aco.pwnote = txt;
  else if (['ssid', 'wpass', 'wifi_try', 'wifi_ok', 'wifi_fail', 'wifi2_ok', 'wifi2_del', 'wifi2_same'].includes(code)) { aco.wfnote = txt; if (['wifi_ok', 'wifi_fail', 'wifi2_ok', 'wifi2_del'].includes(code)) aco.wf = false; }
  else if (code === 'restart') aco.note = txt;
  updAccess(true);
}
function accBody() {
  const a = ainfo(); if (!a) return '';
  const mode = accMode(a), pwOk = (aco.pwnote && `<div class="mut row" style="gap:5px;margin-top:8px">${ic('info-circle', 14)}<span>${esc(aco.pwnote)}</span></div>`) || '';
  // Drei Teile mit Farbstreifen links: Web-Passwort (lila), Home Assistant (blau), WLAN (grün)
  let h = `<div class="grp" style="--gc:var(--ac)"><div class="grph">${ic(mode === 'off' ? 'lock-open' : 'lock', 16)} ${tr.pwTitle}</div>
    <div class="li" style="padding:6px 0"><span class="grow" data-v="accst"></span></div>`;
  if (mode === 'yaml') h += `<div class="mut">${tr.pwYamlTxt}</div>`;
  else {
    if (!aco.pw && !aco.rm) {
      if (mode === 'off') h += `<div class="mut row" style="gap:5px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.pwHint}</span></div>`;
      h += `<div class="row" style="gap:8px;margin-top:10px"><button class="btn grow" data-pw="open">${ic('key', 16)} ${mode === 'off' ? tr.pwSet : tr.pwChange}</button>${mode === 'on' ? `<button class="btn" data-pw="rm">${ic('lock-open', 16)} ${tr.pwRemove}</button>` : ''}</div>`;
    }
    if (aco.rm) h += `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${tr.pwRmAsk}</span><button class="btn sm" data-pw="rmno">${tr.cancel}</button><button class="btn sm d" data-pw="rmyes">${tr.yes}</button></div>`;
    if (aco.pw) h += `<div style="margin-top:10px"><input type="text" id="pwu" maxlength="32" autocomplete="username" autocapitalize="none" placeholder="${tr.pwUser}" value="${esc(accUser(a) || 'admin')}">
      <input type="password" id="pwp" maxlength="64" autocomplete="new-password" placeholder="${tr.pwNew}" style="margin-top:8px"><input type="password" id="pwp2" maxlength="64" autocomplete="new-password" placeholder="${tr.pwRep}" style="margin-top:8px">
      <div class="mut" style="margin-top:6px">${tr.pwRule}</div><div class="err" id="pwerr"></div>
      <div class="row" style="gap:8px;margin-top:8px"><button class="btn grow" data-pw="cancel">${tr.cancel}</button><button class="btn p grow" data-pw="save">${ic('check', 16)} ${tr.save}</button></div></div>`;
    h += pwOk;
  }
  h += `</div><div class="grp" style="--gc:var(--on)"><div class="grph">${ic('wifi', 16)} ${tr.wfTitle}</div>`;
  if (a.w1 !== undefined) {
    // Liste mit zwei Plätzen wie bei Tasmota
    const cur = stateTxt(info.e.ssid) || '';
    const slot = (n, name) => `<div class="li" style="padding:8px 0;gap:10px"><span class="tile s" style="width:30px;height:30px;font-weight:700;background:var(--togbg);color:var(--tog)">${n}</span>
      <span class="grow" style="min-width:0;overflow-wrap:anywhere">${name ? `<b>${esc(name)}</b>` : `<span class="mut">${tr.wfEmpty}</span>`}${name && name === cur ? ` <span class="pill" style="background:var(--onbg);color:var(--on);margin-left:4px">${tr.wfActive}</span>` : ''}</span>
      ${aco.wf ? '' : `<button class="btn ib" data-wf="edit${n}" aria-label="${tr.wfEdit}">${ic('pencil', 16)}</button>${n === 2 && name ? `<button class="btn ib" data-wf="del2" aria-label="${tr.wfDel}">${ic('trash', 16)}</button>` : ''}`}</div>`;
    h += slot(1, a.w1) + slot(2, a.w2);
    if (aco.w2del) h += `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${tr.wfDelQ}</span><button class="btn sm" data-wf="delno">${tr.cancel}</button><button class="btn sm d" data-wf="delyes">${tr.yes}</button></div>`;
    if (!aco.wf) h += `<div class="mut row" style="gap:5px;margin-top:6px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.wfSlotHint}</span></div>`;
  } else {
    h += `<div class="li" style="padding:6px 0"><span class="grow">${tr.wfCur}</span><span class="sub" data-v="ssid"></span></div>`;
    if (a.sta && !aco.wf) h += `<button class="btn w" data-wf="open" style="margin-top:6px">${ic('refresh', 16)} ${tr.wfChange}</button>`;
  }
  if (aco.wf) h += `<div style="margin-top:6px">${a.w1 !== undefined ? `<div style="font-weight:600;margin-bottom:4px">${tr.wfSlot.replace('{n}', aco.slot)}</div>` : ''}${wifiFields('wf')}<div class="err" id="wferr"></div><div class="row" style="gap:8px;margin-top:8px"><button class="btn grow" data-wf="cancel">${tr.cancel}</button><button class="btn p grow" data-wf="save">${ic('check', 16)} ${tr.save}</button></div></div>`;
  if (aco.wfnote) h += `<div class="mut row" style="gap:5px;margin-top:8px">${ic('info-circle', 14)}<span>${esc(aco.wfnote)}</span></div>`;
  const e = info.e;
  if (has(e.wifi_tx) && !aco.wf) h += `<div style="margin-top:12px;padding-top:4px;border-top:1px solid var(--bd)"></div><div class="vrow"><div class="lbl">${ic('antenna', 14)} ${tr.txLbl}</div>${valIn('wtx', +val(e.wifi_tx), 'dB', 1)}</div>
    <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.txHint}</span></div>`;
  h += `</div><div class="mut row" style="gap:5px;margin-top:16px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.btnHint}</span></div>`;
  return h;
}
// Home Assistant: Verbindung und Kopplung (nur im fertigen Image, Teil der Home-Assistant-Karte)
function haBody() {
  const a = ainfo(); if (!a) return '';
  let h = `<div class="li" style="padding:6px 0"><span class="grow" data-v="hast"></span></div>`;
  if (aco.ha) h += `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${a.use ? tr.haAskOff : tr.haAskOn}</span><button class="btn sm" data-ha="no">${tr.cancel}</button><button class="btn sm d" data-ha="yes">${tr.yes}</button></div>`;
  else h += `<button class="btn w" data-ha="ask" style="margin-top:6px">${a.use ? tr.haOffBtn : tr.haOnBtn}</button>`;
  if (aco.note) h += `<div class="mut row" style="gap:5px;margin-top:8px">${ic('info-circle', 14)}<span>${esc(aco.note)}</span></div>`;
  h += `<div class="mut" style="margin-top:6px;font-size:13px">${tr.haApi}</div>`;
  return h;
}
function updAccess(force) {
  if (!g('accbody')) return;
  if (force) { g('accbody').__h = null; if (g('habody')) g('habody').__h = null; }
  const c1 = patch('accbody', accBody()), c2 = g('habody') ? patch('habody', haBody()) : false;
  if (c1 || c2) bindAccess();
}
function bindAccess() {
  if (!AC()) return;
  if (g('wtx')) bindVal('wtx', { min: 8.5, max: 20, step: 0.5, dec: 1, entity: info.e.wifi_tx });
  bindNets('wf');
  qa('[data-pw]').forEach((b) => (b.onclick = async () => {
    const k = b.dataset.pw;
    if (k === 'open') { aco.pw = true; aco.pwnote = ''; updAccess(true); return; }
    if (k === 'cancel') { aco.pw = false; updAccess(true); return; }
    if (k === 'rm') { aco.rm = true; updAccess(true); return; }
    if (k === 'rmno') { aco.rm = false; updAccess(true); return; }
    if (k === 'rmyes') { aco.rm = false; accWait = 'rm'; await post(AC().acc_reset, 'press'); return; }
    if (k === 'save') {
      const u = g('pwu').value.trim(), p = g('pwp').value, p2 = g('pwp2').value, er = g('pwerr');
      if (!/^[A-Za-z0-9._-]{1,32}$/.test(u)) { er.textContent = tr.accRes.user; return; }
      if (p.length < 8 || p.length > 64 || /["\\]/.test(p) || /[^\x20-\x7e]/.test(p)) { er.textContent = tr.accRes.pass; return; }
      if (p !== p2) { er.textContent = tr.pwMismatch; return; }
      er.textContent = ''; accWait = 'pw'; await post(AC().acc_set, 'set', { value: u + '\n' + p });
    }
  }));
  qa('[data-ha]').forEach((b) => (b.onclick = async () => {
    const k = b.dataset.ha, a = ainfo();
    if (k === 'ask') { aco.ha = true; updAccess(true); return; }
    if (k === 'no') { aco.ha = false; updAccess(true); return; }
    aco.ha = false; aco.note = tr.restarting; updAccess(true);
    await post(AC().ha_use, a.use ? 'turn_off' : 'turn_on');
  }));
  qa('[data-wf]').forEach((b) => (b.onclick = async () => {
    const k = b.dataset.wf;
    const a = ainfo();
    if (k === 'open') { aco.wf = true; aco.slot = 1; aco.wfnote = ''; wf.ssid = ''; updAccess(true); return; }
    if (k === 'edit1' || k === 'edit2') { aco.wf = true; aco.slot = +k.slice(4); aco.w2del = false; wf.ssid = (aco.slot === 1 ? a.w1 : a.w2) || ''; aco.wfnote = wf.ssid ? tr.wfPassAgain : ''; updAccess(true); if (g('wfpass') && wf.ssid) g('wfpass').focus(); return; }
    if (k === 'del2') { aco.w2del = true; updAccess(true); return; }
    if (k === 'delno') { aco.w2del = false; updAccess(true); return; }
    if (k === 'delyes') { aco.w2del = false; updAccess(true); await post(AC().wifi2_set, 'set', { value: '' }); return; }
    if (k === 'cancel') { aco.wf = false; aco.wfnote = ''; updAccess(true); return; }
    const ssid = g('wfssid').value.trim(), pass = g('wfpass').value, er = g('wferr');
    if (!ssid) { er.textContent = tr.wzNoSsid; return; }
    if (pass && pass.length < 8) { er.textContent = tr.wzPassLen; return; }
    if (aco.slot === 2) { er.textContent = ''; await post(AC().wifi2_set, 'set', { value: ssid + '\n' + pass }); return; }
    er.textContent = ''; aco.wfnote = tr.accRes.wifi_try; accWait = 'wifi'; await post(AC().wifi_set, 'set', { value: ssid + '\n' + pass });
  }));
}
const accHint = () => { const a = ainfo(); if (!a || !a.ok || accMode(a) !== 'off' || store.get('hintAcc', '')) return ''; return `<div class="card row" style="gap:10px;align-items:flex-start"><div class="tile s" style="background:var(--sunbg);color:var(--sun)">${ic('shield-lock', 18)}</div><div class="grow"><div style="font-weight:600">${tr.accHintT}</div><div class="mut">${tr.accHint}</div><div class="row" style="gap:8px;margin-top:10px"><button class="btn sm p" data-goto="sec-access">${tr.accSetup}</button><button class="btn sm" data-accx="1">${tr.later}</button></div></div></div>`; };
const verCmp = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); } return 0; };
async function checkNew() {
  const el = g('fwnew'); if (!el || !AC()?.repo) return;
  try {
    const r = await fetch('https://api.github.com/repos/' + AC().repo + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return; const j = await r.json(), tag = String(j.tag_name || '').replace(/^v/, '');
    const A = (j.assets || []).filter((x) => /\.ota\.bin$/.test(x.name)), hw = (info && info.hw) || 's60', a = A.find((x) => x.name.startsWith(hw + '-plug-')) || (hw === 's60' ? A.find((x) => !/-(de|en)-/.test(x.name)) || A[0] : null);
    if (!tag || !g('fwnew')) return;
    el.innerHTML = verCmp(tag, info.v) > 0 && a
      ? `<div class="banner" style="background:var(--sunbg);color:var(--sun);margin-top:10px">${ic('download', 18)}<span class="grow">${tr.newVer.replace('{v}', esc(tag))}<br><span style="font-size:13px">${tr.newVerHow}</span></span><a class="btn sm p" href="${esc(a.browser_download_url)}">${tr.dl}</a></div>`
      : `<div class="mut row" style="gap:5px;margin-top:8px;color:var(--on)">${ic('check', 14)} ${tr.upToDate}</div>`;
  } catch (e) { /* kein Internet im Browser (z. B. im Ersatz-WLAN) */ }
}

// ---------- Start ----------
const chName = (c) => val(c.t) || `${tr.channel} ${c.n}`;
// Anzeigename: bei einem Relais der selbst vergebene Name (z. B. „Stehlampe“), sonst der Gerätename aus der Firmware
const ownName = () => { const c = info?.ch; if (!c || c.length !== 1) return ''; const v = String(val(c[0].t) || '').trim(); return v === 'Steckdose' ? '' : v; };
const dispName = () => ownName() || info?.name || 'Plug';
function chCards() {
  const chs = info.ch || [], single = chs.length === 1;
  if (single) return '';
  return chs.map((c, i) => {
    const on = !!val(c.s), col = on ? ['var(--on)', 'var(--onbg)'] : ['var(--tx3)', 'var(--card2)'];
    const w = single && has(info.e.power) ? Math.round(+val(info.e.power) || 0) : null;
    const pill = `<span class="pill" style="background:${col[1]};color:${col[0]}">${ic(on ? 'bulb' : 'bulb-off', 13)}${on ? tr.switchedOn : tr.switchedOff}</span>`;
    return single
      ? `<div class="card row" style="gap:16px;padding:16px"><button class="pw" data-tg="${i}" style="background:${col[1]};color:${col[0]};box-shadow:0 0 0 6px ${on ? 'var(--onbg)' : 'transparent'}" aria-label="${esc(chName(c))}">${ic('power', 40)}</button>
        <div class="grow">${w !== null ? `<div style="font-size:34px;font-weight:600;line-height:1.1">${w}<span style="font-size:15px;color:var(--tx2);font-weight:400"> W</span></div>` : `<div style="font-size:19px;font-weight:600">${esc(chName(c))}</div>`}
        <div style="margin-top:6px">${pill}</div></div></div>`
      : `<div class="card row"><button class="pw sm" data-tg="${i}" style="background:${col[1]};color:${col[0]}" aria-label="${esc(chName(c))}">${ic('power', 26)}</button>
        <div class="grow"><div style="font-weight:600">${esc(chName(c))}</div><div style="margin-top:4px">${pill}</div></div></div>`;
  }).join('');
}
function metrics() {
  const e = info.e, m = [], st = EN() ? stats() : null;
  if (st) {
    const t = [['coin-euro', 'gold', tr.costToday, eur(st.tc), num(st.td, 2) + ' kWh'], ['calendar-month', 'vio', tr.cost30, eur(st.mc), num(st.m, 1) + ' kWh']];
    if (has(e.voltage)) t.push(['bolt', 'sun', tr.voltage, num(val(e.voltage), 1) + ' V', '']);
    if (has(e.current)) t.push(['wave-sine', 'tog', tr.current, num(val(e.current), 2) + ' A', '']);
    return `<div class="g2" style="margin-top:12px">${t.map(([i, c, k, v, sub]) => `<div class="met"><div class="tile s" style="background:var(--${c}bg);color:var(--${c})">${ic(i, 18)}</div><div class="k">${k}</div><div class="v tn">${v}</div>${sub ? `<div class="mut tn">${sub}</div>` : ''}</div>`).join('')}</div>`;
  }
  if (has(e.voltage)) m.push(['bolt', 'sun', tr.voltage, num(val(e.voltage), 1) + ' V']);
  if (has(e.current)) m.push(['wave-sine', 'tog', tr.current, num(val(e.current), 2) + ' A']);
  if (has(e.energy_today)) m.push(['calendar-stats', 'vio', tr.today, num(val(e.energy_today), 2) + ' kWh']);
  if (has(e.energy)) m.push(['chart-arcs', 'ac', tr.total, num(val(e.energy) / 1000, 2) + ' kWh']);
  if (!m.length) return '';
  return `<div class="g2" style="margin-top:12px">${m.map(([i, c, k, v]) => `<div class="met"><div class="tile s" style="background:var(--${c}bg);color:var(--${c})">${ic(i, 18)}</div><div class="k">${k}</div><div class="v">${/\d/.test(v) && !/NaN/.test(v) ? v : '–'}</div></div>`).join('')}</div>`;
}
function homeStatus() {
  const e = info.e, rows = [];
  if (info.f?.timer) {
    const nx = nextInfo();
    rows.push(`<div class="li go" data-next="${nx.slot}"><div class="tile" style="background:var(--${nx.col}bg);color:var(--${nx.col})">${ic(nx.paused ? 'alarm-off' : 'alarm')}</div><div class="grow"><div style="font-weight:600">${tr.nextTimer}</div><div class="sub">${nx.text}</div></div>${ic('chevron-right', 18)}</div>`);
  }
  const st = EN() ? stats() : null;
  if (st && val(EN().dl_on)) {
    rows.push(`<div class="li go" data-goplan="auto"><div class="tile" style="background:var(--orbg);color:var(--or)">${ic('battery-3')}</div><div class="grow">
      <div class="row" style="justify-content:space-between"><span style="font-weight:600">${tr.dlName}</span><span class="mut tn" id="hs_dl_txt"></span></div>
      <div class="bar" style="margin-top:6px"><div id="hs_dl_bar"></div></div>
      ${st.dr ? `<div class="mut" style="margin-top:4px;color:var(--${st.ov ? 'tx3' : 'off'})">${st.ov ? tr.dlOverride : tr.dlReached}</div>` : ''}</div>${ic('chevron-right', 18)}</div>`);
  }
  if (has(e.overload)) {
    const ov = !!val(e.overload), lim = val(e.overload_limit), w = val(e.overload_power);
    rows.push(`<div class="li go" data-goto="sec-limit" data-focus="olim"><div class="tile" style="background:var(--${ov ? 'offbg' : 'onbg'});color:var(--${ov ? 'off' : 'on'})">${ic(ov ? 'alert-triangle' : 'shield-check')}</div>
      <div class="grow"><div style="font-weight:600;${ov ? 'color:var(--off)' : ''}">${ov ? tr.ovlTripped : tr.ovlOk}</div><div class="sub">${ov && w ? `${tr.ovlAt} ${num(w, 0)} W · ` : ''}${lim !== undefined ? `${tr.limit} ${num(lim, 0)} W` : ''}</div></div>${ic('chevron-right', 18)}</div>`);
    if (ov) rows.push(`<div style="padding:0 0 12px"><button class="btn d w" data-reon>${ic('power', 18)} ${tr.reOn}</button></div>`);
  }
  return rows.length ? `<div class="card" style="padding:4px 16px">${rows.join('')}</div>` : '';
}
const vStart = () => `<div id="acchint"></div><div id="hero"></div><div id="chs"></div><div id="mets"></div><div id="sunrow"></div><div id="hstat"></div>`;

// LED-Kranz: 50 Segmente, fließend grün -> orange -> rot
const RN = 50, RG = [22, 163, 74], RO = [249, 115, 22], RR = [229, 72, 77];
const mixA = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgbA = (f) => (f < 0.6 ? mixA(RG, RO, f / 0.6 * 0.35) : f < 0.85 ? mixA(RG, RO, 0.35 + (f - 0.6) / 0.25 * 0.65) : mixA(RO, RR, Math.min(1, (f - 0.85) / 0.15)));
const rgb = (f, a = 1) => (a === 1 ? `rgb(${rgbA(f)})` : `rgba(${rgbA(f)},${a})`);
let ring = { lvl: 0, anim: 0, on: null, tgt: 0 };
const limitW = () => { const l = +val(info.e.overload_limit); return isFinite(l) && l > 0 ? l : 3680; };
function heroOn() { return (info.ch || []).some((c) => !!val(c.s)); }
function buildHero() {
  const el = g('hero'); if (!el) return;
  const cx = 125, sw = 17, r = 125 - sw / 2 - 3, st = 270 / RN;
  const a = (deg) => [cx + r * Math.cos(deg * Math.PI / 180), cx + r * Math.sin(deg * Math.PI / 180)];
  let paths = '';
  for (let i = 0; i < RN; i++) {
    const a0 = 135 + i * st + 1.1, a1 = a0 + st - 2.2, p0 = a(a0), p1 = a(a1);
    paths += `<path id="rs${i}" d="M${p0[0].toFixed(2)} ${p0[1].toFixed(2)} A${r} ${r} 0 0 1 ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}" stroke="var(--card2)" stroke-width="${sw}" fill="none"/>`;
  }
  const single = (info.ch || []).length === 1, hasP = has(info.e.power);
  el.innerHTML = `<div class="hero" id="herocard"><div class="ring"><svg viewBox="0 0 250 250" width="250" height="250" aria-hidden="true">${paths}</svg>
    <div class="knob ${single ? 'tap' : ''}" id="knob" ${single ? 'role="button" tabindex="0"' : ''} aria-label="${esc(single ? chName(info.ch[0]) : tr.total2)}">
      <span id="kic">${ic('power', 30)}</span>
      ${hasP ? `<span class="tn" id="kw" style="font-size:40px;font-weight:600;line-height:1.05"></span><span class="sub" style="font-size:14px">${tr.watt}</span>`
             : `<span id="kst" style="font-size:16px;font-weight:600;margin-top:4px"></span>`}</div></div>
    <div style="margin-top:2px;display:flex;justify-content:center;gap:6px;align-items:center;flex-wrap:wrap"><span id="kpill" class="pill" style="font-size:13px;padding:4px 11px"></span><span id="kchips" style="display:contents"></span></div>
    ${hasP && has(info.e.overload_limit) ? `<button class="klim" id="klim" data-goto="sec-limit" data-focus="olim" aria-label="${tr.ovlLimit}">
      <span id="klim_i" class="klim_i">${ic('shield-check', 20)}</span>
      <span class="grow" style="text-align:left"><span class="klim_l">${tr.ovlLimit}</span><span class="klim_v tn" id="klim_w"></span></span>
      <span style="text-align:right"><span class="klim_l" id="klim_pl">${tr.loadPct}</span><span class="klim_v tn" id="klim_p"></span></span>
      <span style="color:var(--tx3)">${ic('chevron-right', 18)}</span></button>
      <div class="klim_bar"><div id="klim_bar"></div></div>` : `<div id="kpct" class="tn mut" style="margin-top:6px"></div>`}
    <div id="qtrow" style="margin-top:12px;text-align:left"></div></div><div id="qtsheet"></div>`;
  ring = { lvl: 0, anim: 0, on: null, tgt: 0, hasP };
  const kl = g('klim'); if (kl) kl.onclick = () => go('setup', 'sec-limit', 'olim');
  const k = g('knob');
  const tgl = () => { k.classList.add('press'); setTimeout(() => k.classList.remove('press'), 130); try { navigator.vibrate && navigator.vibrate(15); } catch (e) { /* egal */ } post(info.ch[0].s, 'toggle'); };
  let lp = 0, longed = false;
  k.onpointerdown = () => { longed = false; if (!EN()) return; lp = setTimeout(() => { longed = true; try { navigator.vibrate && navigator.vibrate(30); } catch (e) { /* egal */ } qtOpen = !qtOpen; renderQt(); }, 550); };
  const cancelLp = () => clearTimeout(lp);
  k.onpointerup = cancelLp; k.onpointerleave = cancelLp; k.onpointercancel = cancelLp;
  k.oncontextmenu = (e) => e.preventDefault();
  if (single) {
    k.onclick = () => { if (longed) { longed = false; return; } tgl(); };
    k.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tgl(); } };
  }
}
function drawRing() {
  const n = Math.round(ring.lvl);
  for (let i = 0; i < RN; i++) { const p = g('rs' + i); if (p) p.setAttribute('stroke', i < n ? rgb((i + 0.5) / RN) : 'var(--card2)'); }
}
const easeOut = (t) => 1 - Math.pow(1 - t, 3), easeIn = (t) => t * t, easeIO = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
function ringSeq(steps) {
  cancelAnimationFrame(ring.anim); let i = 0, from = ring.lvl, t0 = performance.now();
  const tick = () => {
    const now = performance.now(), s = steps[i], k = Math.min(1, (now - t0) / s.ms); ring.lvl = from + (s.to - from) * s.ease(k); drawRing();
    if (k >= 1) { i++; if (i >= steps.length) return; from = ring.lvl; t0 = now; }
    ring.anim = requestAnimationFrame(tick);
  };
  ring.anim = requestAnimationFrame(tick);
}
function updHero() {
  if (!g('herocard')) return;
  const on = heroOn(), hasP = has(info.e.power), w = on && hasP ? Math.max(0, +val(info.e.power) || 0) : 0;
  const p = hasP ? Math.min(1, w / limitW()) : (on ? 1 : 0), col = on ? rgb(p) : 'var(--tx3)';
  const k = g('knob');
  k.style.background = on ? rgb(p, 0.14) : 'var(--card2)'; k.style.boxShadow = `inset 0 0 0 3px ${on ? rgb(p, 0.55) : 'var(--bd)'}`; k.style.color = on ? 'var(--tx)' : 'var(--tx3)';
  g('kic').style.color = col;
  if (g('kw')) g('kw').textContent = num(Math.round(w), 0); else g('kst').textContent = on ? tr.on : tr.off;
  g('herocard').style.borderColor = on ? col : 'var(--bd)';
  const label = !on ? tr.switchedOff : !hasP || p < 0.6 ? tr.switchedOn : p < 0.85 ? tr.highLoad : tr.nearLimit;
  g('kpill').style.background = on ? rgb(p, 0.14) : 'var(--card2)'; g('kpill').style.color = col;
  g('kpill').innerHTML = `<span style="width:7px;height:7px;border-radius:50%;background:${col}"></span>${label}`;
  if (g('kpct')) g('kpct').textContent = (hasP ? `${Math.round(p * 100)} % ${tr.of} ${num(limitW(), 0)} W` : '');
  if (g('klim')) {
    const ov = !!val(info.e.overload), lc = ov ? 'var(--off)' : on ? col : 'var(--tx3)';
    g('klim_w').textContent = `${num(limitW(), 0)} W`;
    g('klim_p').textContent = ov ? tr.tripped : `${Math.round(p * 100)} %`; g('klim_p').style.color = lc;
    g('klim_i').style.color = ov ? 'var(--off)' : on ? col : 'var(--on)';
    g('klim_i').innerHTML = ic(ov ? 'alert-triangle' : 'shield-check', 20);
    const b = g('klim_bar'); b.style.width = `${ov ? 100 : Math.round(p * 100)}%`; b.style.background = lc;
  }
  updChips(); updQtRow();
  const tgt = on ? p * RN : 0;
  if (ring.on === null) { ring.on = on; ring.tgt = tgt; ring.lvl = tgt; drawRing(); return; }
  if (on !== ring.on) {
    ring.on = on; ring.tgt = tgt;
    ringSeq(on ? [{ to: RN, ms: 400, ease: easeIn }, { to: tgt, ms: 1200, ease: easeOut }] : [{ to: 0, ms: 500, ease: easeIO }]);
  } else if (Math.abs(tgt - ring.tgt) > 0.2) { ring.tgt = tgt; ringSeq([{ to: tgt, ms: 300, ease: easeOut }]); }
}
let qtOpen = false, qtMin = 30, qtSec = 0, qtSel = 1, qtTot = 0, ovlSince = 0;
const clock = (secs) => { const d = new Date(Date.now() + secs * 1000); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
function qtPrev() { const t = qtMin * 60 + qtSec; return t < 1 ? '' : (qtSel === 2 ? tr.qtPre2 : tr.qtPre1).replace('{t}', clock(t)).replace('{d}', dur(t)); }
function qtSet(mode, secs) { secs = Math.max(1, Math.min(86400, Math.round(secs))); post(EN().qt, 'set', { value: `${mode};${Math.floor(secs / 60)};${secs % 60}` }); }
function updQtRow() {
  const el = g('qtrow'); if (!el) return;
  if (!EN()) { el.innerHTML = ''; return; }
  const st = stats() || {}, on = heroOn(), ql = on ? liveLeft('ql') : -1, key = ql >= 0 ? 'run' + st.qm : 'idle';
  if (ql < 0) qtTot = 0; else if (ql > qtTot) qtTot = ql;
  if (el.dataset.k !== key) {
    el.dataset.k = key;
    if (key === 'idle') {
      el.innerHTML = `<button class="btn w" id="qtbtn" style="background:var(--viobg);color:var(--vio);padding:11px 14px;justify-content:flex-start;gap:12px;text-align:left">${ic('hourglass', 22)}<span class="grow"><span style="display:block;font-weight:600">${tr.qtTitle}</span><span style="display:block;font-size:13px;opacity:.85;font-weight:400">${tr.qtSub}</span></span>${ic('chevron-right', 18)}</button>`;
      g('qtbtn').onclick = () => { qtOpen = true; qtSel = heroOn() ? qtSel : 2; renderQt(); g('qtsheet')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    } else {
      el.innerHTML = `<div style="background:var(--viobg);color:var(--vio);border-radius:14px;padding:11px 14px"><div class="row" style="gap:6px;font-size:13px">${ic('hourglass', 14)}<span>${st.qm === 2 ? tr.qtRun2 : tr.qtRun1}</span></div>
        <div class="tn" id="qtleft" style="font-size:26px;font-weight:600;line-height:1.25"></div>
        <div style="height:6px;border-radius:3px;background:var(--bg);margin-top:6px;overflow:hidden"><div id="qtbar" style="height:100%;background:var(--vio);width:0"></div></div></div>
        <div class="g2" style="margin-top:8px"><button class="btn" id="qtplus">${ic('plus', 16)} ${tr.qtPlus5}</button><button class="btn" id="qtstop" style="background:var(--offbg);color:var(--off)">${ic('x', 16)} ${tr.cancel}</button></div>`;
      g('qtplus').onclick = () => { const s2 = stats() || {}, l = liveLeft('ql'); if (l >= 0) { qtTot += 300; qtSet(s2.qm || 1, l + 300); } };
      g('qtstop').onclick = () => { post(EN().qt, 'set', { value: '' }); };
    }
  }
  if (g('qtleft')) { g('qtleft').textContent = mmss(ql) + ' min'; g('qtbar').style.width = (qtTot > 0 ? Math.max(0, Math.min(100, ql / qtTot * 100)) : 0) + '%'; }
}
function updHomeVals() {
  const st = EN() ? stats() : null; if (!st || !g('hs_dl_txt')) return;
  const lim = +val(EN().dl_kwh) || 0, fr = lim ? st.td / lim : 0;
  g('hs_dl_txt').textContent = `${num(st.td, 2)} / ${num(lim, 1)} kWh`;
  g('hs_dl_bar').style.width = Math.min(100, fr * 100) + '%';
  g('hs_dl_bar').style.background = `var(--${fr < 0.8 ? 'on' : fr < 1 ? 'or' : 'off'})`;
}
function updChips() {
  const el = g('kchips'); if (!el || !EN()) return;
  const st = stats(); if (!st) { el.innerHTML = ''; return; }
  const c = [], on = heroOn(), ql = on ? liveLeft('ql') : -1, sb = on ? liveLeft('sb') : -1, dl = on ? liveLeft('dl') : -1;
  // Aufbau nur, wenn sich die Art der Etiketten ändert; die Zahlen werden direkt getauscht
  const pw = +val(info.e.power), lim = +val(info.e.overload_limit), dly = has(info.e.overload_delay) ? +val(info.e.overload_delay) : 5;
  let ov = -1;
  if (on && has(info.e.overload) && !val(info.e.overload) && isFinite(pw) && lim > 0 && pw > lim) { if (!ovlSince) ovlSince = Date.now(); ov = Math.max(0, Math.ceil((isFinite(dly) ? dly : 5) - (Date.now() - ovlSince) / 1000)); } else ovlSince = 0;
  if (ov >= 0) c.push(`<span class="pill" style="font-size:13px;padding:4px 11px;background:var(--offbg);color:var(--off)">${ic('alert-triangle', 13)}<span class="tn">${tr.ovlIn} <span id="ch_ov"></span> s</span></span>`);
  if (dl >= 0 && dl < 3600) c.push(`<span class="pill go" data-goto2="auto" style="font-size:13px;padding:4px 11px;background:var(--orbg);color:var(--or);cursor:pointer">${ic('battery-2', 13)}${tr.limitIn} <span id="ch_dl" class="tn"></span></span>`);
  if (sb >= 0) c.push(`<span class="pill go" data-goto2="auto" style="font-size:13px;padding:4px 11px;background:var(--togbg);color:var(--tog);cursor:pointer">${ic('zzz', 13)}${st.sbi ? tr.sbNeverOff : tr.standbyOff} <span id="ch_sb" class="tn"></span></span>`);
  if (patch(el, c.join(''))) {
    qa('[data-qtc]', el).forEach((b) => (b.onclick = () => { qtOpen = true; renderQt(); }));
    qa('[data-goto2]', el).forEach((b) => (b.onclick = () => { go('plan'); setTimeout(() => g('autosec')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); }));
  }
  if (g('ch_ov')) g('ch_ov').textContent = ov;
  if (g('ch_dl')) g('ch_dl').textContent = dur(dl);
  if (g('ch_sb')) g('ch_sb').textContent = mmss(sb);
}
function renderQt() {
  const el = g('qtsheet'); if (!el) return;
  if (!qtOpen || !EN() || liveLeft('ql') >= 0) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="card" style="border:2px solid var(--vio)">
   <div class="row" style="gap:10px"><div class="tile s" style="background:var(--viobg);color:var(--vio)">${ic('hourglass', 18)}</div><span class="grow" style="font-weight:600">${tr.qtTitle}</span><button class="btn ib" id="qtx" aria-label="${tr.cancel}">${ic('x', 18)}</button></div>
   <div class="g2" style="margin-top:12px">${[[1, tr.qtMode1], [2, tr.qtMode2]].map(([m, n]) => `<button class="chip" data-qs="${m}" ${qtSel === m ? 'aria-pressed="true"' : ''}>${n}</button>`).join('')}</div>
   <div class="g3" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-top:10px">${[15, 30, 60, 120].map((m) => `<button class="chip" data-qm="${m}" ${qtMin === m && !qtSec ? 'aria-pressed="true"' : ''}>${m < 60 ? m + ' min' : m / 60 + ' h'}</button>`).join('')}</div>
   <div class="lbl">${ic('pencil', 14)} ${tr.qtOwn}</div><div class="g2">${valIn('qtown', qtMin, tr.min, 0)}${valIn('qtsec', qtSec, 's', 0)}</div>
   <div class="err" id="qterr"></div>
   <div id="qtprev" style="margin-top:10px;padding:9px 12px;border-radius:12px;background:var(--viobg);color:var(--vio);text-align:center;font-size:14px">${qtPrev()}</div>
   <button class="btn w" id="qtgo" style="margin-top:10px;background:var(--ac);color:#fff;font-weight:600">${ic('player-play', 18)} ${tr.qtGo}</button>
   <div class="mut row" style="gap:5px;margin-top:10px">${ic('info-circle', 14)} ${tr.qtRuns}</div></div>`;
  qa('[aria-pressed="true"]', el).forEach((b) => b.classList.add('a'));
  g('qtx').onclick = () => { qtOpen = false; renderQt(); };
  qa('[data-qs]', el).forEach((b) => (b.onclick = () => { qtSel = +b.dataset.qs; renderQt(); }));
  qa('[data-qm]', el).forEach((b) => (b.onclick = () => { qtMin = +b.dataset.qm; qtSec = 0; renderQt(); }));
  const mark = () => { qa('[data-qm]', el).forEach((b) => b.classList.toggle('a', +b.dataset.qm === qtMin && qtSec === 0)); g('qterr').textContent = ''; g('qtprev').textContent = qtPrev(); };
  bindVal('qtown', { min: 0, max: 1440, step: 1, dec: 0, onShow: (v) => { qtMin = v; mark(); } });
  bindVal('qtsec', { min: 0, max: 59, step: 5, dec: 0, onShow: (v) => { qtSec = v; mark(); } });
  g('qtgo').onclick = () => {
    const t = qtMin * 60 + qtSec;
    if (t < 1 || t > 86400) { g('qterr').textContent = tr.qtBad; return; }
    if (qtSel === 1 && !heroOn()) { g('qterr').textContent = tr.offOnly; return; }
    qtTot = t; qtSet(qtSel, t); qtOpen = false; renderQt();
  };
}
function sunRow() {
  const l = loc();
  if (!l) return `<div class="card row go" data-goto="sec-loc" style="cursor:pointer"><div class="tile" style="background:var(--sunbg);color:var(--sun)">${ic('sun-high')}</div><div class="grow"><div style="font-weight:600">${tr.setLoc}</div><div class="sub">${tr.noLoc}</div></div>${ic('chevron-right', 18)}</div>`;
  const r = sunMin(true, l.la, l.lo), s = sunMin(false, l.la, l.lo);
  if (r < 0) return `<div class="card sub">${tr.polar}</div>`;
  const dl = s - r, now = new Date(), m = now.getHours() * 60 + now.getMinutes(), f = Math.max(0, Math.min(1, (m - r) / dl));
  const bx = (1 - f) * (1 - f) * 4 + 2 * (1 - f) * f * 35 + f * f * 66, by = (1 - f) * (1 - f) * 23 + 2 * (1 - f) * f * -6 + f * f * 23;
  return `<div class="card row go" data-goto="sec-loc" style="cursor:pointer;padding:12px 14px;gap:8px">
   <div class="row grow" style="gap:8px"><div class="tile s sunic" style="background:var(--sunbg);color:var(--sun)">${ic('sunrise', 18)}</div><div><div class="mut" style="color:var(--tx2);font-size:13px">${tr.sunrise}</div><div class="tn" style="font-weight:600">${hm(r)}</div></div></div>
   <div style="text-align:center;flex:none"><svg viewBox="0 0 70 26" width="70" height="26" aria-hidden="true" style="display:block;margin:0 auto"><path d="M4 23 Q35 -6 66 23" fill="none" stroke="var(--sun)" stroke-width="2.5" stroke-dasharray="2 4" stroke-linecap="round"/><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.5" fill="${m >= r && m <= s ? 'var(--sun)' : 'var(--tx3)'}"/></svg>
    <div class="tn" style="font-size:13px;font-weight:600;margin-top:-2px">${Math.floor(dl / 60)} h ${dl % 60} min</div><div style="font-size:10px;color:var(--tx3)">${tr.daylight}</div></div>
   <div class="row grow" style="gap:8px;justify-content:flex-end;text-align:right"><div><div class="mut" style="color:var(--tx2);font-size:13px">${tr.sunset}</div><div class="tn" style="font-weight:600">${hm(s)}</div></div><div class="tile s sunic" style="background:var(--setbg);color:var(--set)">${ic('sunset-2', 18)}</div></div></div>`;
}

// ---------- Zeitplan ----------
const tIds = () => info.f?.timer?.t || [];
const slots = () => tIds().map((id) => parseT(val(id)));
const ACT = { 1: ['bulb', 'on'], 0: ['bulb-off', 'off'], 2: ['switch-3', 'tog'] };
const actName = (a) => (a === 1 ? tr.on : a === 0 ? tr.off : tr.tog);
const DIRS = [['±', 'rdBoth', 'arrows-horizontal'], ['+', 'rdLater', 'arrow-right'], ['−', 'rdEarlier', 'arrow-left']];
function dayTxt(d) {
  if (d === 127) return tr.daily; if (d === 31) return tr.workdays; if (d === 96) return tr.weekend;
  return tr.days.filter((_, i) => (d >> i) & 1).join(' ');
}
function baseMin(t) {
  if (t.mode === 0) return t.min;
  const l = loc(); if (!l) return -1;
  const s = sunMin(t.mode === 1, l.la, l.lo); return s < 0 ? -1 : s + t.off;
}
function window_(t) {
  const b = baseMin(t); if (b < 0) return null;
  return { b, lo: t.rnd && t.dir !== 1 ? b - t.rnd : b, hi: t.rnd && t.dir !== 2 ? b + t.rnd : b };
}
function chTxt(mask) {
  const chs = info.ch || []; if (chs.length < 2) return '';
  const sel = chs.filter((c) => (mask >> (c.n - 1)) & 1);
  return sel.length === chs.length ? tr.all : sel.map((c) => esc(chName(c))).join(', ');
}
function nextInfo() {
  const v = val(info.f?.timer?.next), paused = val(info.f?.timer?.master) === false;
  if (paused) return { text: tr.allPaused, slot: -1, col: 'ac', paused: true };
  if (!v) return { text: tr.noNext, slot: -1, col: 'ac' };
  const [t, a, n, tm] = v.split(';'); const s = slots()[+n - 1];
  const extra = s && s.mode ? ` · ${s.mode === 1 ? tr.sunrise : tr.sunset}${s.off ? ' ' + (s.off > 0 ? '+' : '−') + Math.abs(s.off) : ''}` : '';
  return { text: `${actName(+a)} ${tm === '1' ? tr.tomorrow + ' ' : ''}${tr.at} ${t}${extra}`, slot: +n - 1, col: ACT[+a] ? ACT[+a][1] : 'ac' };
}
function sunCard() {
  const l = loc();
  if (!l) return `<div class="card row go" data-goto="sec-loc" style="cursor:pointer"><div class="tile" style="background:var(--sunbg);color:var(--sun)">${ic('sun-high')}</div><div class="grow"><div style="font-weight:600">${tr.sunToday}</div><div class="sub">${tr.noLoc}</div></div><span class="btn sm">${ic('map-pin', 14)} ${tr.setLoc}</span></div>`;
  const r = sunMin(true, l.la, l.lo), s = sunMin(false, l.la, l.lo);
  if (r < 0) return `<div class="card sub">${ic('sun-high')} ${tr.polar}</div>`;
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  const f = Math.max(0, Math.min(1, (m - r) / (s - r))), up = m >= r && m <= s;
  const P0 = [20, 62], P1 = [150, -18], P2 = [280, 62];
  const B = (t) => [0, 1].map((k) => (1 - t) * (1 - t) * P0[k] + 2 * (1 - t) * t * P1[k] + t * t * P2[k]);
  const Q1 = [P0[0] + (P1[0] - P0[0]) * f, P0[1] + (P1[1] - P0[1]) * f], Q2 = B(f);
  const dl = s - r, name = val(info.e.locname);
  return `<div class="card" style="padding:14px 16px 10px">
  <div class="row" style="justify-content:space-between">
   <div class="row" style="gap:10px"><div class="tile" style="background:var(--sunbg);color:var(--sun)">${ic('sunrise', 22)}</div><div><div class="mut" style="color:var(--tx2)">${tr.sunrise}</div><div style="font-size:20px;font-weight:600">${hm(r)}</div></div></div>
   <div class="row" style="gap:10px;text-align:right"><div><div class="mut" style="color:var(--tx2)">${tr.sunset}</div><div style="font-size:20px;font-weight:600">${hm(s)}</div></div><div class="tile" style="background:var(--setbg);color:var(--set)">${ic('sunset-2', 22)}</div></div></div>
  <svg viewBox="0 0 300 70" width="100%" style="display:block;margin-top:6px" aria-hidden="true">
   <path d="M20 62 Q150 -18 280 62" fill="none" stroke="var(--bd)" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>
   ${f > 0 ? `<path d="M20 62 Q${Q1[0].toFixed(1)} ${Q1[1].toFixed(1)} ${Q2[0].toFixed(1)} ${Q2[1].toFixed(1)}" fill="none" stroke="var(--sun)" stroke-width="3" stroke-linecap="round"/>` : ''}
   <line x1="8" y1="62" x2="292" y2="62" stroke="var(--bd)" stroke-width="1.5"/>
   <circle cx="${Q2[0].toFixed(1)}" cy="${Q2[1].toFixed(1)}" r="9" fill="${up ? 'var(--sun)' : 'var(--tx3)'}"/></svg>
  <div class="row" style="justify-content:space-between;font-size:13px;color:var(--tx2);margin-top:2px">
   <span class="row" style="gap:4px">${ic('hourglass', 14)} ${Math.floor(dl / 60)} h ${dl % 60} min ${tr.daylight}</span>
   <span class="row go" data-goto="sec-loc" style="gap:4px;cursor:pointer">${ic('map-pin', 14)} ${esc(name || `${num(l.la, 2)}°, ${num(l.lo, 2)}°`)}</span></div></div>`;
}
function masterCard() {
  const on = val(info.f.timer.master) !== false, n = slots().filter((t) => t && t.en).length, nx = nextInfo();
  return `<div class="card row"><div class="tile" style="background:var(--acbg);color:var(--ac)">${ic(on ? 'alarm' : 'alarm-off')}</div>
  <div class="grow"><div style="font-weight:600">${tr.allTimers}</div><div class="sub">${on ? `${n} ${tr.active}${nx.slot >= 0 ? ' · ' + tr.next + ' ' + val(info.f.timer.next).split(';')[0] : ''}` : tr.allPaused}</div></div>
  <button class="sw ${on ? 'a' : ''}" data-master role="switch" aria-checked="${on}" aria-label="${tr.allTimers}"></button></div>`;
}
function timerList() {
  const s = slots(), used = s.filter(Boolean).length, master = val(info.f.timer.master) !== false;
  let h = '';
  s.forEach((t, i) => {
    if (!t) return;
    const [aic, c] = ACT[t.act] || ACT[1], w = window_(t);
    const offT = t.off ? ' ' + (t.off > 0 ? '+' : '−') + Math.abs(t.off) : '';
    const trig = t.mode === 0 ? ['clock-hour-4', 'ac', tr.time] : t.mode === 1 ? ['sunrise', 'sun', tr.sunrise + offT] : ['sunset-2', 'set', tr.sunset + offT];
    const sub = [actName(t.act), dayTxt(t.days)], ct = chTxt(t.mask); if (ct) sub.push(ct); if (!t.en) sub.push(tr.paused);
    h += `<div class="card row" style="padding:12px 12px 12px 14px;opacity:${t.en && master ? 1 : 0.55}">
    <div class="tile" style="background:var(--${c}bg);color:var(--${c})">${ic(aic, 22)}</div>
    <div class="grow"><div class="row" style="gap:6px;flex-wrap:wrap"><span style="font-size:20px;font-weight:600">${w ? hm(w.b) : '––:––'}</span>
      <span class="pill" style="background:var(--${trig[1]}bg);color:var(--${trig[1]})">${ic(trig[0], 12)}${trig[2]}</span>
      ${t.rnd ? `<span class="pill" style="background:var(--viobg);color:var(--vio)">${ic('dice-5', 12)}${DIRS[t.dir || 0][0]}${t.rnd}</span>` : ''}</div>
      <div class="sub" style="margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub.join(' · ')}</div></div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
      <button class="sw ${t.en ? 'a' : ''}" data-en="${i}" role="switch" aria-checked="${!!t.en}" aria-label="${tr.active}"></button>
      <div class="row" style="gap:6px"><button class="btn ib" data-ed="${i}" aria-label="${tr.editTimer}" style="width:32px;height:32px">${ic('pencil', 16)}</button>
      <button class="btn ib" data-del="${i}" aria-label="${tr.del}" style="width:32px;height:32px;color:var(--off)">${ic('trash', 16)}</button></div></div></div>`;
    if (delAsk === i) h += `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${tr.confirmDel}</span><button class="btn sm" data-delno>${tr.cancel}</button><button class="btn sm d" data-delyes="${i}">${tr.del}</button></div>`;
  });
  if (!ed) {
    h += `<button class="btn w" data-add style="margin-top:12px;border:2px dashed var(--bd);background:transparent;color:var(--ac);font-weight:600;padding:12px">${ic('circle-plus', 20)} ${tr.addTimer} <span class="mut">(${used}/${s.length})</span></button>`;
    if (addErr) h += `<div class="err">${addErr}</div>`;
  }
  return h;
}
const vPlan = () => `<div id="sun"></div><div id="master"></div><div id="tlist"></div><div id="editor">${ed ? editor() : ''}</div>${EN() ? autoSec() : ''}`;
let autoOpen = { sb: false, dl: false };
const ASW = (k) => (k === 'sb' ? EN().sb_on : k === 'sbi' ? EN().sbi_on : EN().dl_on);
function autoSec() {
  const E2 = EN(), sbOn = !!val(E2.sb_on), dlOn = !!val(E2.dl_on);
  const row = (k, icon, col, name, on, body) => `<div class="card hc" style="--k:var(--${col})">
    <div class="row hd" style="gap:10px"><div class="tile" style="background:var(--${col}bg);color:var(--${col})">${ic(icon, 20)}</div>
      <div class="grow go" data-aopen="${k}" style="cursor:pointer"><div class="hdt">${name}</div><div class="sub" id="a_${k}_sum"></div></div>
      <span data-aopen="${k}" style="color:var(--tx3);cursor:pointer;transform:rotate(${autoOpen[k] ? 180 : 0}deg)">${ic('chevron-down', 18)}</span>
      <button class="sw ${on ? 'a' : ''}" data-asw="${k}" role="switch" aria-checked="${on}" aria-label="${name}"></button></div>
    ${autoOpen[k] ? `<div style="margin-top:6px">${body}</div>` : ''}</div>`;
  return `<div class="lbl" id="autosec" style="margin-top:22px">${ic('robot', 14)} ${tr.automatik}</div>`
    + row('sb', 'zzz', 'tog', tr.sbName, sbOn, `<div class="sub">${tr.sbSub}</div>
       <div class="vrow"><div class="lbl">${tr.lessThan}</div>${valIn('sbw', +val(E2.sb_w), 'W', 1)}</div>
       <div class="vrow"><div class="lbl">${tr.longerThan}</div>${valIn('sbmin', +val(E2.sb_min), tr.min, 0)}</div>
       <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.sbArm}</span></div>
       ${has(E2.sbi_on) ? `<div class="row" style="gap:10px;margin-top:16px;padding-top:12px;border-top:1px solid var(--bd)"><div class="grow"><div style="font-weight:600">${tr.sbIdle}</div><div class="sub">${tr.sbIdleHint}</div></div><button class="sw ${val(E2.sbi_on) ? 'a' : ''}" data-asw="sbi" role="switch" aria-checked="${!!val(E2.sbi_on)}" aria-label="${tr.sbIdle}"></button></div>
       <div id="sbi_wrap" ${val(E2.sbi_on) ? '' : 'hidden'}><div class="vrow"><div class="lbl">${tr.sbIdleMin}</div>${valIn('sbimin', +val(E2.sbi_min), tr.min, 0)}</div></div>` : ''}`)
    + row('dl', 'battery-3', 'or', tr.dlName, dlOn, `<div class="sub">${tr.dlSub}</div>
       <div class="vrow"><div class="lbl">${tr.maxDay}</div>${valIn('dlkwh', +val(E2.dl_kwh), 'kWh', 1)}</div>
       <div class="bar" style="margin-top:12px"><div id="a_dl_bar"></div></div>
       <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.dlHint}</span></div>`);
}
function updAuto() {
  const E2 = EN(); if (!E2 || !g('autosec')) return;
  const st = stats() || {}, p = +val(info.e.power) || 0;
  const sb = liveLeft('sb');
  const sbiOn = has(E2.sbi_on) && !!val(E2.sbi_on);
  if (g('sbi_wrap')) g('sbi_wrap').hidden = !sbiOn;
  if (g('a_sb_sum')) g('a_sb_sum').innerHTML = `<span class="tn">&lt; ${num(+val(E2.sb_w), 1)} W · ${num(+val(E2.sb_min), 0)} ${tr.min}</span>` + (sbiOn ? ` · ${tr.sbNever} <span class="tn">${num(+val(E2.sbi_min), 0)} ${tr.min}</span>` : '')
    + (val(E2.sb_on) ? ` · ${tr.now} <span class="tn">${num(p, 1)} W</span>${sb >= 0 ? ` · ${st.sbi ? tr.sbWait + ' · ' : ''}${tr.offIn} <b class="tn">${mmss(sb)}</b>` : ''}` : '');
  const lim = +val(E2.dl_kwh) || 0, fr = lim ? (st.td || 0) / lim : 0;
  if (g('a_dl_sum')) g('a_dl_sum').innerHTML = `<span class="tn">${num(st.td || 0, 2)} / ${num(lim, 1)} kWh · ${eur(st.tc || 0)}</span>` + (st.dr ? ` · ${st.ov ? tr.dlOverride : tr.dlReached}` : '');
  if (g('a_dl_bar')) { g('a_dl_bar').style.width = Math.min(100, fr * 100) + '%'; g('a_dl_bar').style.background = `var(--${fr < 0.8 ? 'on' : fr < 1 ? 'or' : 'off'})`; }
  syncVal('sbw', val(E2.sb_w)); syncVal('sbmin', val(E2.sb_min)); if (has(E2.sbi_min)) syncVal('sbimin', val(E2.sbi_min)); syncVal('dlkwh', val(E2.dl_kwh));
}
function bindAuto() {
  const E2 = EN(); if (!E2 || !g('autosec')) return;
  qa('[data-aopen]').forEach((b) => (b.onclick = () => { autoOpen[b.dataset.aopen] = !autoOpen[b.dataset.aopen]; rerenderAuto(); }));
  qa('[data-asw]').forEach((b) => (b.onclick = () => { const id = ASW(b.dataset.asw); post(id, val(id) ? 'turn_off' : 'turn_on'); }));
  bindVal('sbw', { min: 0.5, max: 200, step: 0.5, dec: 1, entity: E2.sb_w });
  bindVal('sbmin', { min: 1, max: 240, step: 1, dec: 0, entity: E2.sb_min });
  if (has(E2.sbi_min)) bindVal('sbimin', { min: 1, max: 600, step: 1, dec: 0, entity: E2.sbi_min });
  bindVal('dlkwh', { min: 0.1, max: 100, step: 0.1, dec: 1, entity: E2.dl_kwh });
  updAuto();
}
function rerenderAuto() {
  const el = g('autosec'); if (!el) return;
  let n = el; const parts = [];
  while (n) { parts.push(n); n = n.nextElementSibling; }
  const wrap = document.createElement('div'); wrap.innerHTML = autoSec();
  parts.forEach((x) => x.remove());
  [...wrap.children].forEach((c) => g('main').appendChild(c));
  bindAuto();
}

function editor() {
  const t = ed, chs = info.ch || [], l = loc();
  const segA = [[1, 'bulb', tr.on], [0, 'bulb-off', tr.off], [2, 'switch-3', tr.tog]];
  const segM = [[0, 'clock-hour-4', tr.time], [1, 'sunrise', tr.riseFull], [2, 'sunset-2', tr.setFull]];
  const sunName = t.mode === 1 ? tr.sunrise : tr.sunset;
  return `<div class="card" style="margin-top:16px;border:2px solid var(--ac)">
  <div class="row" style="font-weight:600;gap:8px"><span style="color:var(--ac)">${ic('adjustments-alt', 22)}</span>${edSlot >= 0 && slots()[edSlot] ? tr.editTimer + ' ' + (edSlot + 1) : tr.newTimer}</div>
  <div class="lbl">${ic('calendar-time', 14)} ${tr.weekdays}</div>
  <div class="g7">${tr.days.map((d, i) => `<button class="chip" style="padding:9px 0" data-day="${i}" ${(t.days >> i) & 1 ? 'aria-pressed="true"' : ''}>${d}</button>`).join('')}</div>
  <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${[[127, tr.daily], [31, tr.workdays], [96, tr.weekend]].map(([v, n]) => `<button class="btn sm" data-days="${v}">${n}</button>`).join('')}</div>
  <div class="lbl">${ic('power', 14)} ${tr.action}</div>
  <div class="g3">${segA.map(([v, i, n]) => `<button class="chip col" data-act="${v}" ${t.act === v ? 'aria-pressed="true"' : ''}>${ic(i, 19)}<span>${n}</span></button>`).join('')}</div>
  <div class="lbl">${ic('sparkles', 14)} ${tr.trigger}</div>
  <div class="g3">${segM.map(([v, i, n]) => `<button class="chip col" data-mode="${v}" ${t.mode === v ? 'aria-pressed="true"' : ''}>${ic(i, 19)}<span>${n}</span></button>`).join('')}</div>
  ${t.mode === 0
    ? `<div class="lbl">${ic('clock-hour-4', 14)} ${tr.time}</div><input type="time" id="etime" value="${hm(t.min)}">`
    : `<div class="lbl">${ic('arrows-horizontal', 14)} ${tr.fixedOff} ${sunName}</div>
       <div class="step"><button id="eminus" aria-label="${tr.earlierBtn}">−</button>
         <div class="grow" style="text-align:center"><div id="eoffv" style="font-size:17px;font-weight:600"></div><div class="sub tn" id="eofft" style="font-size:13px"></div></div>
         <button id="eplus" aria-label="${tr.laterBtn}">+</button></div>
       <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${[-60, -30, 0, 30, 60].map((v) => `<button class="btn sm" data-q="${v}" ${t.off === v ? 'aria-pressed="true"' : ''}>${v === 0 ? tr.exact : (v > 0 ? '+' : '−') + Math.abs(v)}</button>`).join('')}</div>
       <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${l ? tr.offHint : tr.noLoc}</span></div>`}
  <div class="lbl">${ic('dice-5', 14)} ${tr.randTitle}</div>
  <div class="g3">${DIRS.map(([sym, k], n) => `<button class="chip col" data-dir="${n}" ${(t.dir || 0) === n ? 'aria-pressed="true"' : ''}><span style="font-size:17px;font-weight:700">${sym}</span><span>${tr[k]}</span></button>`).join('')}</div>
  <div class="row" style="margin-top:10px"><input type="range" id="ernd" min="0" max="60" step="1" value="${t.rnd}" style="accent-color:var(--vio)"><span id="ernv" class="pill" style="background:var(--viobg);color:var(--vio);min-width:70px;justify-content:center"></span></div>
  <div class="mut row" style="gap:5px;margin-top:6px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.randHint}</span></div>
  <div id="ewin"></div>
  ${chs.length > 1 ? `<div class="lbl">${ic('plug', 14)} ${tr.channels}</div><div class="g2">${chs.map((c) => `<button class="chip" data-ch="${c.n}" ${(t.mask >> (c.n - 1)) & 1 ? 'aria-pressed="true"' : ''}>${esc(chName(c))}</button>`).join('')}</div>
    <div class="row" style="gap:6px;margin-top:8px"><button class="btn sm" data-chall>${tr.all}</button><button class="btn sm" data-chnone>${tr.none}</button></div>` : ''}
  <div class="err" id="eerr">${edErr}</div>
  <div class="row" style="margin-top:14px"><button class="btn p grow" data-save>${ic('check', 18)} ${tr.save}</button><button class="btn" data-cancel>${tr.cancel}</button></div></div>`;
}
function edWindow() {
  const t = ed; if (!g('ewin')) return;
  g('ernv').textContent = t.rnd ? DIRS[t.dir || 0][0] + ' ' + t.rnd + ' ' + tr.min : tr.randOff;
  if (g('eoffv')) {
    g('eoffv').textContent = t.off === 0 ? tr.exact : t.off > 0 ? `${t.off} ${tr.after}` : `${-t.off} ${tr.before}`;
    const l = loc(); g('eofft').textContent = l ? `${tr.todayLc} ${hm(sunMin(t.mode === 1, l.la, l.lo) + t.off)}` : '';
    qa('#editor [data-q]').forEach((b) => b.classList.toggle('a', +b.dataset.q === t.off));
  }
  const w = window_(t);
  if (!w) { g('ewin').innerHTML = ''; return; }
  const from = w.b - 90, pct = (v) => Math.max(0, Math.min(100, (v - from) / 180 * 100));
  g('ewin').innerHTML = `${t.rnd ? `<div style="position:relative;height:30px;background:var(--card2);border-radius:11px;overflow:hidden;margin-top:12px">
    <div style="position:absolute;top:0;bottom:0;left:${pct(w.lo)}%;width:${pct(w.hi) - pct(w.lo)}%;background:var(--viobg);border-left:2px solid var(--vio);border-right:2px solid var(--vio)"></div>
    <div style="position:absolute;top:4px;bottom:4px;left:calc(${pct(w.b)}% - 1px);width:2px;background:var(--ac);border-radius:2px"></div></div>` : ''}
    <div class="row" style="gap:8px;margin-top:12px;padding:10px 12px;border-radius:14px;background:var(--card2);font-size:14px"><span style="color:var(--ac)">${ic('calendar-time', 18)}</span>
    <span>${t.rnd ? `${tr.todayBetween} <b class="tn">${hm(w.lo)}</b> ${tr.and} <b class="tn">${hm(w.hi)}</b>` : `${tr.todayExactly} <b class="tn">${hm(w.b)}</b>`}</span></div>`;
}
function rerenderEditor() {
  const el = g('editor'); if (!el) return;
  el.innerHTML = ed ? editor() : '';
  qa('#editor [aria-pressed="true"]').forEach((b) => b.classList.add('a'));
  if (g('tlist')) g('tlist').innerHTML = timerList();
  bindDyn(); bindEditor(); edWindow();
}
function openEditor(slot) {
  const s = slots();
  if (slot < 0) { slot = s.findIndex((x) => !x); if (slot < 0) { addErr = tr.maxTimers; refresh(); return; } }
  edSlot = slot; edErr = ''; addErr = ''; delAsk = -1;
  const all = (info.ch || []).reduce((m, c) => m | (1 << (c.n - 1)), 0) || 1;
  ed = s[slot] ? { ...s[slot] } : { en: 1, act: 1, mode: 0, min: 420, off: 0, days: 31, rnd: 0, mask: all, dir: 0 };
  rerenderEditor();
  setTimeout(() => g('editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
}


// ---------- Simulation ----------
const PI = () => info.f?.presence;
const pres = () => { try { return JSON.parse(val(PI()?.info) || 'null'); } catch (e) { return null; } };
const parseW = (s) => { const a = String(s || '').split(';').map(Number); if (a.length !== 9 || a.some((x) => !isFinite(x))) return null; const [en, sm, smi, so, em, emi, eo, days, mask] = a; return { en, sm, smi, so, em, emi, eo, days, mask }; };
const encW = (w) => [w.en, w.sm, w.smi, w.so, w.em, w.emi, w.eo, w.days, w.mask].join(';');
const wSlots = () => (PI()?.w || []).map((id) => parseW(val(id)));
let swEd = null, swSlot = -1, swDel = -1, swErr = '';
const edgeMin = (mode, mi, off) => { if (mode === 0) return mi; const l = loc(); if (!l) return -1; const s = sunMin(mode === 1, l.la, l.lo); return s < 0 ? -1 : Math.max(0, Math.min(1439, s + off)); };
const edgeTxt = (mode, mi, off) => (mode === 0 ? hm(mi) : (mode === 1 ? tr.sunrise : tr.sunset) + (off ? ' ' + (off > 0 ? '+' : '−') + Math.abs(off) + ' ' + tr.min : ''));
const allMask = () => (info.ch || []).reduce((m, c) => m | (1 << (c.n - 1)), 0) || 1;
const todayWd = () => (new Date().getDay() + 6) % 7;
function simVacOut() {
  if (!val(PI().vac)) return false;
  const f = val(PI().from), t = val(PI().to), d = new Date(), ymd = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  return !(f && t && ymd >= f && ymd <= t);
}
function simHead() {
  const p = pres() || {}, on = !!val(PI().master), now = new Date(), m = now.getHours() * 60 + now.getMinutes(), wd = todayWd();
  const wins = wSlots().filter((w) => w && w.en && (w.days >> wd) & 1).map((w) => [edgeMin(w.sm, w.smi, w.so), edgeMin(w.em, w.emi, w.eo)]).filter(([a, b]) => a >= 0 && b > a);
  let st, col = 'tx2';
  if (!on) st = tr.simOff;
  else if (simVacOut()) st = tr.simVacOut;
  else if (p.act) { st = (p.on ? tr.simNowOn : tr.simNowOff) + (p.nx >= 0 ? ` · ${tr.simNext} ${hm(p.nx)}` : ''); col = p.on ? 'on' : 'ac'; }
  else { const nxt = wins.map((x) => x[0]).filter((a) => a > m).sort((a, b) => a - b)[0]; st = nxt !== undefined ? `${tr.simNextWin} ${hm(nxt)}` : tr.simNoWin; }
  const bar = wins.map(([a, b]) => `<i style="position:absolute;top:0;bottom:0;left:${a / 14.4}%;width:${(b - a) / 14.4}%;border-radius:4px;background:var(--ac);opacity:${on ? 0.9 : 0.35}"></i>`).join('');
  return `<div class="card"><div class="row"><div class="tile" style="background:var(--acbg);color:var(--ac)">${ic('home-shield', 22)}</div>
  <div class="grow"><div style="font-weight:600">${tr.simTitle}</div><div class="sub">${tr.simSub}</div></div>
  <button class="sw ${on ? 'a' : ''}" data-sim="master" role="switch" aria-checked="${on}" aria-label="${tr.simTitle}"></button></div>
  <div class="row" style="gap:6px;margin-top:10px;font-size:14px;color:var(--${col === 'tx2' ? 'tx2' : col})">${ic(p.on ? 'bulb' : 'bulb-off', 16)}<span>${st}</span></div>
  <div style="position:relative;height:22px;border-radius:6px;background:var(--card2);margin-top:10px;overflow:hidden">${bar}<b style="position:absolute;top:0;bottom:0;left:${m / 14.4}%;width:2px;background:var(--off)"></b></div>
  <div class="row tn" style="justify-content:space-between;font-size:13px;color:var(--tx3);margin-top:2px"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div></div>`;
}
function simList() {
  const s = wSlots(), used = s.filter(Boolean).length, on = !!val(PI().master);
  let h = `<div class="lbl" style="margin-top:16px">${ic('calendar-time', 14)} ${tr.simWindows}</div>`;
  s.forEach((w, i) => {
    if (!w) return;
    const sub = [dayTxt(w.days)], ct = chTxt(w.mask); if (ct) sub.push(ct); if (!w.en) sub.push(tr.paused);
    h += `<div class="card row" style="padding:12px 12px 12px 14px;opacity:${w.en && on ? 1 : 0.55}"><div class="tile" style="background:var(--acbg);color:var(--ac)">${ic('clock-hour-4', 22)}</div>
    <div class="grow"><div style="font-weight:600" class="tn">${edgeTxt(w.sm, w.smi, w.so)} ${tr.simUntil} ${edgeTxt(w.em, w.emi, w.eo)}</div><div class="sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub.join(' · ')}</div></div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px"><button class="sw ${w.en ? 'a' : ''}" data-swen="${i}" role="switch" aria-checked="${!!w.en}" aria-label="${tr.active}"></button>
    <div class="row" style="gap:6px"><button class="btn ib" data-swed="${i}" aria-label="${tr.simEdit}" style="width:32px;height:32px">${ic('pencil', 16)}</button><button class="btn ib" data-swdel="${i}" aria-label="${tr.del}" style="width:32px;height:32px;color:var(--off)">${ic('trash', 16)}</button></div></div></div>`;
    if (swDel === i) h += `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${tr.confirmDel}</span><button class="btn sm" data-swdelno>${tr.cancel}</button><button class="btn sm d" data-swdelyes="${i}">${tr.del}</button></div>`;
  });
  if (!swEd) {
    h += `<button class="btn w" data-swadd style="margin-top:8px;border:2px dashed var(--bd);background:transparent;color:var(--ac);font-weight:600;padding:12px">${ic('circle-plus', 20)} ${tr.simAdd} <span class="mut">(${used}/${s.length})</span></button>`;
    if (swErr) h += `<div class="err">${swErr}</div>`;
  }
  return h;
}
function edgeEd(k, mode, mi, off, title) {
  const segM = [[0, 'clock-hour-4', tr.time], [1, 'sunrise', tr.riseFull], [2, 'sunset-2', tr.setFull]];
  return `<div class="lbl">${ic(k === 's' ? 'player-play' : 'player-stop', 14)} ${title}</div>
  <div class="g3">${segM.map(([v, i, n]) => `<button class="chip col" data-sm="${k}${v}" ${mode === v ? 'aria-pressed="true"' : ''}>${ic(i, 19)}<span>${n}</span></button>`).join('')}</div>
  ${mode === 0 ? `<input type="time" id="${k}time" value="${hm(mi)}" style="margin-top:8px">`
    : `<div class="step" style="margin-top:8px"><button data-so="${k}-" aria-label="${tr.earlierBtn}">−</button><div class="grow" style="text-align:center"><div style="font-size:17px;font-weight:600">${off === 0 ? tr.exact : off > 0 ? `${off} ${tr.after}` : `${-off} ${tr.before}`}</div><div class="sub tn" style="font-size:13px">${(() => { const t = edgeMin(mode, 0, off); return t >= 0 ? tr.todayLc + ' ' + hm(t) : ''; })()}</div></div><button data-so="${k}+" aria-label="${tr.laterBtn}">+</button></div>
    <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${[-60, -30, 0, 30, 60].map((v) => `<button class="btn sm" data-sq="${k}${v}" ${off === v ? 'aria-pressed="true"' : ''}>${v === 0 ? tr.exact : (v > 0 ? '+' : '−') + Math.abs(v)}</button>`).join('')}</div>`}`;
}
function simEditor() {
  const t = swEd, chs = info.ch || [];
  return `<div class="card" style="margin-top:12px;border:2px solid var(--ac)"><div class="row" style="font-weight:600;gap:8px"><span style="color:var(--ac)">${ic('adjustments-alt', 22)}</span>${swSlot >= 0 && wSlots()[swSlot] ? tr.simEdit : tr.simNew}</div>
  ${edgeEd('s', t.sm, t.smi, t.so, tr.simStart)}${edgeEd('e', t.em, t.emi, t.eo, tr.simEnd)}
  <div id="swprev" class="row" style="gap:8px;margin-top:12px;padding:10px 12px;border-radius:14px;background:var(--card2);font-size:14px"></div>
  <div class="lbl">${ic('calendar-time', 14)} ${tr.weekdays}</div><div class="g7">${tr.days.map((d, i) => `<button class="chip" style="padding:9px 0" data-sd="${i}" ${(t.days >> i) & 1 ? 'aria-pressed="true"' : ''}>${d}</button>`).join('')}</div>
  <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">${[[127, tr.daily], [31, tr.workdays], [96, tr.weekend]].map(([v, n]) => `<button class="btn sm" data-sds="${v}">${n}</button>`).join('')}</div>
  ${chs.length > 1 ? `<div class="lbl">${ic('plug', 14)} ${tr.channels}</div><div class="g2">${chs.map((c) => `<button class="chip" data-sch="${c.n}" ${(t.mask >> (c.n - 1)) & 1 ? 'aria-pressed="true"' : ''}>${esc(chName(c))}</button>`).join('')}</div>` : ''}
  <div class="err" id="swerr">${swErr}</div>
  <div class="row" style="margin-top:14px"><button class="btn p grow" data-swsave>${ic('check', 18)} ${tr.save}</button><button class="btn" data-swcancel>${tr.cancel}</button></div></div>`;
}
function updSwPrev() {
  const el = g('swprev'); if (!el || !swEd) return;
  const a = edgeMin(swEd.sm, swEd.smi, swEd.so), b = edgeMin(swEd.em, swEd.emi, swEd.eo);
  el.innerHTML = a < 0 || b < 0 ? `<span style="color:var(--ac)">${ic('calendar-time', 18)}</span><span>${tr.noLoc}</span>`
    : b <= a ? `<span style="color:var(--off)">${ic('alert-triangle', 18)}</span><span style="color:var(--off)">${tr.simBadOrder}</span>`
    : `<span style="color:var(--ac)">${ic('calendar-time', 18)}</span><span>${tr.simWinToday} <b class="tn">${hm(a)}</b> ${tr.simUntil} <b class="tn">${hm(b)}</b></span>`;
}
let simBehOpen = false;
function vSim() {
  const sw = (k, t, sub, ico) => `<div class="row" style="gap:10px;margin-top:12px"><div class="grow"><div style="font-weight:600">${t}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div><button class="sw" data-sim="${k}" role="switch" aria-label="${t}"></button></div>`;
  return `<div id="simhead"></div><div class="mut row" style="gap:5px;margin:8px 2px 0;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.simInfo}</span></div>
  <div id="simlist"></div><div id="simed"></div>
  <div class="card" style="margin-top:16px"><div class="row go" data-simbeh style="gap:10px;cursor:pointer"><span style="color:var(--vio)">${ic('dice-5', 22)}</span><div class="grow"><div style="font-weight:600">${tr.simBeh}</div><div class="sub" id="simbehsum"></div></div><span id="simbehchev" style="color:var(--tx3);transform:rotate(${simBehOpen ? 180 : 0}deg)">${ic('chevron-down', 18)}</span></div>
   <div id="simbehbody" ${simBehOpen ? '' : 'hidden'}><div class="vrow"><div class="lbl">${tr.simOnFrom}</div>${valIn('sim_on1', 15, tr.min, 0)}</div><div class="vrow"><div class="lbl">${tr.simOnTo}</div>${valIn('sim_on2', 45, tr.min, 0)}</div>
   <div class="vrow"><div class="lbl">${tr.simPauseFrom}</div>${valIn('sim_p1', 10, tr.min, 0)}</div><div class="vrow"><div class="lbl">${tr.simPauseTo}</div>${valIn('sim_p2', 40, tr.min, 0)}</div>
   ${sw('end_off', tr.simEndOff, '', 'power')}</div></div>
  <div class="card"><div class="row" style="gap:10px"><div class="tile" style="background:var(--sunbg);color:var(--sun)">${ic('plane', 22)}</div><div class="grow"><div style="font-weight:600">${tr.simVac}</div><div class="sub">${tr.simVacSub}</div></div><button class="sw" data-sim="vac" role="switch" aria-label="${tr.simVac}"></button></div>
   <div id="simvac" hidden><div class="lbl">${tr.simFrom}</div><input type="date" id="sim_from"><div class="lbl">${tr.simTo}</div><input type="date" id="sim_to"></div></div>`;
}
function updSim() {
  if (!PI()) return;
  patch('simhead', simHead()); patch('simlist', simList());
  if (swEd && g('simed') && !g('simed').innerHTML) rerenderSw();
  if (!swEd && g('simed')) g('simed').innerHTML = '';
  [['master'], ['end_off'], ['vac']].forEach(([k]) => qa(`[data-sim="${k}"]`).forEach((b) => { const on = !!val(PI()[k]); b.classList.toggle('a', on); b.setAttribute('aria-checked', on); }));
  if (g('simvac')) g('simvac').hidden = !val(PI().vac);
  if (g('simbehsum')) { const v = (k) => num(+val(PI()[k]), 0); g('simbehsum').textContent = tr.simBehSum.replace('{a}', v('on_min')).replace('{b}', v('on_max')).replace('{c}', v('p_min')).replace('{d}', v('p_max')); }
  [['sim_on1', 'on_min'], ['sim_on2', 'on_max'], ['sim_p1', 'p_min'], ['sim_p2', 'p_max']].forEach(([i, k]) => syncVal(i, val(PI()[k])));
  [['sim_from', 'from'], ['sim_to', 'to']].forEach(([i, k]) => { const el = g(i); if (el && document.activeElement !== el) el.value = val(PI()[k]) || ''; });
  bindSwList(); bindSimSw();
}
function rerenderSw() {
  const el = g('simed'); if (!el) return;
  el.innerHTML = swEd ? simEditor() : '';
  qa('#simed [aria-pressed="true"]').forEach((b) => b.classList.add('a'));
  patch('simlist', simList()); bindSwList(); bindSwEd(); updSwPrev();
}
function bindSwList() {
  const root = g('simlist'); if (!root) return;
  const s = wSlots();
  qa('[data-swen]', root).forEach((b) => (b.onclick = () => { const w = s[+b.dataset.swen]; if (w) post(PI().w[+b.dataset.swen], 'set', { value: encW({ ...w, en: w.en ? 0 : 1 }) }); }));
  qa('[data-swed]', root).forEach((b) => (b.onclick = () => { swSlot = +b.dataset.swed; swEd = { ...s[swSlot] }; swErr = ''; swDel = -1; rerenderSw(); setTimeout(() => g('simed')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); }));
  qa('[data-swdel]', root).forEach((b) => (b.onclick = () => { swDel = +b.dataset.swdel; patch('simlist', simList()); bindSwList(); }));
  qa('[data-swdelno]', root).forEach((b) => (b.onclick = () => { swDel = -1; patch('simlist', simList()); bindSwList(); }));
  qa('[data-swdelyes]', root).forEach((b) => (b.onclick = () => { post(PI().w[+b.dataset.swdelyes], 'set', { value: '' }); swDel = -1; }));
  qa('[data-swadd]', root).forEach((b) => (b.onclick = () => {
    swSlot = s.findIndex((x) => !x);
    if (swSlot < 0) { swErr = tr.simMax; patch('simlist', simList()); bindSwList(); return; }
    swErr = ''; swEd = { en: 1, sm: 2, smi: 1020, so: -30, em: 0, emi: 1380, eo: 0, days: 127, mask: allMask() }; rerenderSw();
    setTimeout(() => g('simed')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }));
}
function bindSwEd() {
  if (!swEd) return;
  const q = (x) => qa('#simed ' + x), t = swEd;
  q('[data-sm]').forEach((b) => (b.onclick = () => { const k = b.dataset.sm[0], v = +b.dataset.sm[1]; if (k === 's') t.sm = v; else t.em = v; rerenderSw(); }));
  q('[data-so]').forEach((b) => (b.onclick = () => { const k = b.dataset.so[0], d = b.dataset.so[1] === '+' ? 5 : -5, f = k === 's' ? 'so' : 'eo'; t[f] = Math.max(-180, Math.min(180, t[f] + d)); rerenderSw(); }));
  q('[data-sq]').forEach((b) => (b.onclick = () => { const k = b.dataset.sq[0], v = +b.dataset.sq.slice(1); t[k === 's' ? 'so' : 'eo'] = v; rerenderSw(); }));
  if (g('stime')) g('stime').oninput = (e) => { if (e.target.value) { t.smi = toMin(e.target.value); updSwPrev(); } };
  if (g('etime')) g('etime').oninput = (e) => { if (e.target.value) { t.emi = toMin(e.target.value); updSwPrev(); } };
  q('[data-sd]').forEach((b) => (b.onclick = () => { t.days ^= 1 << +b.dataset.sd; rerenderSw(); }));
  q('[data-sds]').forEach((b) => (b.onclick = () => { t.days = +b.dataset.sds; rerenderSw(); }));
  q('[data-sch]').forEach((b) => (b.onclick = () => { t.mask ^= 1 << (+b.dataset.sch - 1); rerenderSw(); }));
  q('[data-swcancel]').forEach((b) => (b.onclick = () => { swEd = null; swErr = ''; rerenderSw(); }));
  q('[data-swsave]').forEach((b) => (b.onclick = async () => {
    const err = (m) => { swErr = m; g('swerr').textContent = m; };
    if (!t.days) return err(tr.needDay);
    if ((info.ch || []).length > 1 && !t.mask) return err(tr.needCh);
    if (t.sm === 0 && t.em === 0 && t.emi <= t.smi) return err(tr.simBadOrder);
    b.disabled = true;
    try { await post(PI().w[swSlot], 'set', { value: encW(t) }); swEd = null; swErr = ''; rerenderSw(); } catch (e) { b.disabled = false; err(tr.disconnected); }
  }));
}
function bindSimSw() { qa('[data-sim]').forEach((b) => (b.onclick = () => { const id = PI()[b.dataset.sim]; post(id, val(id) ? 'turn_off' : 'turn_on'); })); }
function bindSim() {
  bindSimSw();
  qa('[data-simbeh]').forEach((b) => (b.onclick = () => { simBehOpen = !simBehOpen; g('simbehbody').hidden = !simBehOpen; g('simbehchev').style.transform = `rotate(${simBehOpen ? 180 : 0}deg)`; }));
  [['sim_on1', 'on_min'], ['sim_on2', 'on_max'], ['sim_p1', 'p_min'], ['sim_p2', 'p_max']].forEach(([i, k]) => bindVal(i, { min: 1, max: 240, step: 1, dec: 0, entity: PI()[k] }));
  [['sim_from', 'from'], ['sim_to', 'to']].forEach(([i, k]) => { if (g(i)) g(i).onchange = (e) => post(PI()[k], 'set', { value: e.target.value }); });
  bindSwList(); bindSwEd();
}

// ---------- Protokoll ----------
const EVSTYLE = {
  on: ['bulb', 'on'], off: ['bulb-off', 'tog'], ovl: ['alert-triangle', 'off'], ovl_ack: ['check', 'on'], boot: ['rotate-clockwise', 'vio'],
  net_up: ['wifi', 'tog'], net_down: ['wifi-off', 'off'], time: ['clock-check', 'sun'], tset: ['calendar-plus', 'ac'], tdel: ['calendar-x', 'ac'],
  loc: ['map-pin', 'vio'], limit: ['shield-check', 'on'], master_on: ['alarm', 'ac'], master_off: ['alarm-off', 'ac'],
  ha_paired: ['home', 'ac'], reset: ['rotate-clockwise', 'ac'], ap_on: ['wifi', 'sun'], ap_ext: ['wifi', 'sun'], ap_off: ['wifi-off', 'tog'],
  acc_set: ['lock', 'ac'], acc_reset: ['lock-open', 'ac'], ha_on: ['home', 'vio'], ha_off: ['home', 'off'], wifi_set: ['wifi', 'tog'], wifi_clear: ['wifi-off', 'off'], cal_ok: ['adjustments', 'ac'], cal_bad: ['adjustments', 'off'], cal_del: ['adjustments', 'off'], wifi2_set: ['wifi', 'tog'], wifi2_del: ['wifi-off', 'off'],
};
const evCat = (c) => (c === 'on' || c === 'off' ? 'sw' : ['ovl', 'net_down'].includes(c) ? 'warn' : 'sys');
function srcTxt(d) {
  let ch = '', r = d || '';
  const m = /^c(\d+):(.*)$/.exec(r); if (m) { const c = (info.ch || []).find((x) => x.n === +m[1]); ch = (c ? chName(c) : tr.channel + ' ' + m[1]) + ' · '; r = m[2]; }
  if (r.startsWith('timer:')) r = 'Timer ' + r.slice(6); else r = tr.src[r] || r;
  return ch + r;
}
function evText(e) {
  const [, , , c, d] = e, t = tr.ev[c] || c;
  if (c === 'on' || c === 'off') return [t, srcTxt(d)];
  if (c === 'ovl') return [t, d + ' W'];
  if (c === 'boot') return [t, tr.rr[d] || d];
  if (c === 'tset' || c === 'tdel') return ['Timer ' + d + ' ' + t, ''];
  if (c === 'loc') return [t, d];
  if (c === 'limit') return [t, d + ' W'];
  if (c === 'reset') return [t, tr.rst[d] || d || ''];
  return [t, d || ''];
}
function evTime(e) {
  if (e[1]) { const dt = new Date(e[1] * 1000), today = new Date().toDateString() === dt.toDateString(); return (today ? '' : pad(dt.getDate()) + '.' + pad(dt.getMonth() + 1) + '. ') + pad(dt.getHours()) + ':' + pad(dt.getMinutes()); }
  return '+' + e[2] + ' ' + tr.afterStart;
}
function evList() {
  const list = events().filter((e) => evFilter === 'all' || (evFilter === 'warn' ? isWarn(e) : evCat(e[3]) === evFilter)).reverse();
  if (!list.length) return `<div class="card mut">${tr.noEvents}</div>`;
  return `<div class="card" style="padding:4px 14px">${list.map((e) => {
    const [i, c] = EVSTYLE[e[3]] || ['info-circle', 'ac'], [a, b] = evText(e), warn = isWarn(e);
    return `<div class="li"><div class="tile s" style="background:var(--${warn ? 'offbg' : c + 'bg'});color:var(--${warn ? 'off' : c})">${ic(i, 18)}</div>
      <div class="grow"><div style="font-weight:600;font-size:14px">${esc(a)}</div>${b ? `<div class="sub" style="font-size:13px">${esc(b)}</div>` : ''}</div><span class="mut">${evTime(e)}</span></div>`;
  }).join('')}</div>`;
}
const LVCOL = { D: '#8a85a3', I: '#7ee2a8', W: '#ffcf6b', E: '#ff8a8a', C: '#b8b2d6', V: '#8a85a3' };
function liveLines() {
  const rows = liveBuf.filter((l) => lvOn[l.lv] !== false && (l.lv !== 'V' || lvOn.D));
  if (!rows.length) return `<span style="color:#7a7494">${tr.waiting}</span>`;
  return rows.map((l) => `<span style="color:${LVCOL[l.lv] || '#d8d4ea'}">${esc(l.t)}</span>`).join('\n');
}
let stRange = 'day', stConfirm = '';
function stTiles() {
  const st = stats(); if (!st) return `<div class="card mut">${tr.loading}</div>`;
  const nd = 1 + st.h.slice(1).filter((v) => v > 0).length, avg = st.m / nd, pt = st.pm >= 0 ? `${tr.at2} ${hm(st.pm)}` : '';
  const t = [['calendar-stats', 'vio', tr.todayLbl[0].toUpperCase() + tr.todayLbl.slice(1), num(st.td, 2) + ' kWh', eur(st.tc)],
    ['calendar-month', 'ac', tr.last30, num(st.m, 1) + ' kWh', eur(st.mc)],
    ['chart-line', 'on', tr.avgDay, num(avg, 2) + ' kWh', eur(st.mc / nd)],
    ['bolt', 'sun', tr.peakToday, num(st.pk, 0) + ' W', pt]];
  return `<div class="g2" style="margin-top:12px">${t.map(([i, c, k, v, sub]) => `<div class="met"><div class="tile s" style="background:var(--${c}bg);color:var(--${c})">${ic(i, 18)}</div><div class="k">${k}</div><div class="v tn">${v}</div><div class="mut tn">${sub}</div></div>`).join('')}</div>`;
}
function stChart() {
  const st = stats(); if (!st) return '';
  const H = 110, W = 300;
  if (stRange === 'day') {
    const c = curve(), lim = has(info.e.overload_limit) ? limitW() : 0;
    const vals = c.filter((v) => v >= 0), max = Math.max(100, lim || 0, ...vals) * 1.05;
    let d = '', started = false, lastX = 0;
    c.forEach((v, i) => { if (v < 0) return; const x = i / 287 * W, y = H - v / max * H; d += (started ? ' L' : `M${x.toFixed(1)} ${H} L`) + `${x.toFixed(1)} ${y.toFixed(1)}`; started = true; lastX = x; });
    if (started) d += ` L${lastX.toFixed(1)} ${H} Z`;
    const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => { const v = Math.round(max * f / 100) * 100, y = H - v / max * H; return `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--bd)"/><text x="${W - 2}" y="${y - 3}" font-size="8" text-anchor="end" fill="var(--tx3)">${v}</text>`; }).join('');
    return `<svg viewBox="0 0 300 130" width="100%" aria-hidden="true">${grid}
      ${lim ? `<line x1="0" x2="${W}" y1="${H - lim / max * H}" y2="${H - lim / max * H}" stroke="var(--off)" stroke-dasharray="3 3"/>` : ''}
      ${started ? `<path d="${d}" fill="var(--acbg)" stroke="var(--ac)" stroke-width="1.5" stroke-linejoin="round"/>` : ''}
      ${[0, 6, 12, 18, 24].map((h) => `<text x="${h / 24 * W}" y="126" font-size="9" text-anchor="${h === 0 ? 'start' : h === 24 ? 'end' : 'middle'}" fill="var(--tx3)">${h}</text>`).join('')}</svg>
      <div class="mut row" style="gap:12px;flex-wrap:wrap"><span><span style="color:var(--ac)">■</span> ${tr.avg5}</span>${lim ? `<span><span style="color:var(--off)">┄</span> ${tr.ovlLimit}</span>` : ''}</div>`;
  }
  const days = [...st.h.slice(1), st.td], dl = val(EN().dl_on) ? +val(EN().dl_kwh) : 0, max = Math.max(0.1, dl, ...days) * 1.08, bw = W / days.length;
  return `<svg viewBox="0 0 300 130" width="100%" aria-hidden="true">${days.map((v, i) => `<rect x="${(i * bw + 1.2).toFixed(1)}" y="${(H - v / max * H).toFixed(1)}" width="${(bw - 2.4).toFixed(1)}" height="${(v / max * H).toFixed(1)}" rx="2" fill="${i === days.length - 1 ? 'var(--ac)' : dl && v > dl ? 'var(--or)' : 'var(--acbg)'}"><title>${num(v, 2)} kWh</title></rect>`).join('')}
    ${dl ? `<line x1="0" x2="${W}" y1="${H - dl / max * H}" y2="${H - dl / max * H}" stroke="var(--or)" stroke-dasharray="3 3"/>` : ''}
    <text x="0" y="126" font-size="9" fill="var(--tx3)">${tr.ago30}</text><text x="${W}" y="126" font-size="9" text-anchor="end" fill="var(--tx3)">${tr.todayLbl}</text></svg>
    ${dl ? `<div class="mut row" style="gap:12px"><span><span style="color:var(--or)">■</span> ${tr.overDl}</span></div>` : ''}`;
}
function stCounters() {
  const st = stats(); if (!st) return '';
  const E2 = EN(), sinceTxt = st.ts ? `${tr.since} ${new Date(st.ts * 1000).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB')}` : '';
  const rows = [['calendar-stats', tr.todayLbl[0].toUpperCase() + tr.todayLbl.slice(1), `${num(st.td, 2)} kWh · ${eur(st.tc)}`, 'rst_today'],
    ['chart-histogram', tr.histName, `${num(st.m - st.td, 1)} kWh · ${eur(st.mc - st.tc)}`, 'rst_hist'],
    ['route', tr.sinceReset, `${num(st.tr, 2)} kWh · ${eur(st.trc)}${sinceTxt ? ' · ' + sinceTxt : ''}`, 'rst_trip'],
    ['chart-arcs', tr.totalDev, `${num(st.tot, 2)} kWh`, '']];
  cntVals = rows.map((r) => r[2]);
  return rows.map(([i, n, v, k], idx) => `<div class="li"><div class="tile s" style="background:var(--acbg);color:var(--ac)">${ic(i, 18)}</div><div class="grow"><div style="font-weight:600">${n}</div><div class="mut tn" id="cnt_v${idx}"></div></div>
    ${k ? `<button class="btn sm" data-rst="${k}" data-n="${esc(n)}">${ic('rotate-clockwise', 14)} ${tr.reset}</button>` : `<span class="mut">${tr.readOnly}</span>`}</div>`).join('')
    + `<div class="li" style="justify-content:center"><button class="btn sm" data-rst="rst_all" data-n="${esc(tr.allCounters)}" style="background:var(--offbg);color:var(--off)">${ic('trash', 14)} ${tr.resetAll}</button></div>`;
}
function vStat() {
  const E2 = EN();
  if (!E2) return `<div class="card mut">${tr.noEvents}</div>`;
  return `<div id="st_tiles"></div>
  <div class="card"><div class="row" style="gap:8px"><span class="grow" style="font-weight:600" id="st_title">${stRange === 'day' ? tr.powerToday : tr.perDay}</span>
    <div class="seg" style="margin:0;grid-template-columns:repeat(2,auto);padding:3px"><button class="${stRange === 'day' ? 'a' : ''}" data-sr="day" style="padding:5px 11px">${tr.h24}</button><button class="${stRange === 'month' ? 'a' : ''}" data-sr="month" style="padding:5px 11px">${tr.d30}</button></div></div>
    <div id="st_chart" style="margin-top:10px"></div></div>
  <div class="card hc" style="--k:var(--gold)"><div class="row hd" style="gap:10px"><div class="tile s" style="background:var(--goldbg);color:var(--gold)">${ic(CUR() === '€' ? 'coin-euro' : 'coins', 18)}</div><div class="grow"><div class="hdt">${tr.price}</div><div class="mut">${tr.priceSub}</div></div></div>
    <div class="vrow"><div class="lbl">${tr.priceLbl}</div>${valIn('price', +val(E2.price), esc(CUR()) + '/kWh', 3)}</div>
    ${E2.cur ? `<div class="vrow"><div class="lbl">${tr.curLbl}</div><input type="text" id="curin" maxlength="4" value="${esc(CUR())}" autocomplete="off" spellcheck="false" style="width:5.5em;text-align:center;font-weight:600"></div>
    <div class="mut" id="curmsg" style="margin-top:6px;font-size:13px">${tr.curSub}</div>` : ''}</div>
  ${E2.mk ? `<div class="card hc" style="--k:var(--vio);padding-bottom:4px"><div class="row hd" style="gap:10px;margin-bottom:0"><div class="tile s">${ic('map-pin', 18)}</div><div class="grow"><div class="hdt">${tr.mkTitle}</div><div class="mut">${tr.mkSub}</div></div></div><div id="st_mk"></div></div><div id="st_mkform">${mkForm()}</div>` : ''}
  ${E2.oh_w ? `<div class="card hc" style="--k:var(--on);padding-bottom:4px"><div class="row hd" style="gap:10px;margin-bottom:0"><div class="tile s">${ic('hourglass', 18)}</div><div class="grow"><div class="hdt">${tr.ohTitle}</div><div class="mut">${tr.ohSub}</div></div></div><div id="st_oh"></div>
    <div class="vrow"><div class="lbl">${tr.ohThr}</div>${valIn('ohw', +val(E2.oh_w), 'W', 1)}</div>
    <div class="li" style="justify-content:center"><button class="btn sm" data-rst="rst_oh" data-n="${esc(tr.ohRstN)}">${ic('rotate-clockwise', 14)} ${tr.reset}</button></div></div>` : ''}
  <div class="lbl" style="margin-top:18px">${ic('route', 14)} ${tr.counters}</div><div class="card" style="padding:4px 16px;margin-top:0" id="st_cnt"></div><div id="st_conf"></div>`;
}
let cntVals = [];
// ---------- Betriebsstunden und Ablesemarken ----------
const hmin = (s) => { s = Math.max(0, Math.round(s / 60)); const h = Math.floor(s / 60), m = s % 60; return h >= 100 ? num(s / 60, 1) + '\u00a0h' : (h ? h + '\u00a0h ' : '') + m + '\u00a0min'; };
const dateTxt = (ts) => new Date(ts * 1000).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB');
// Marke: "kWh|Unixzeit|Relais-s|Last-s|Bemerkung"; Relais-/Last-s = -1 bei Eingabe von Hand
const parseMk = (v) => { if (!v) return null; const a = String(v).split('|'); if (a.length < 5 || !isFinite(+a[0])) return null; return { kwh: +a[0], ts: +a[1] || 0, on: +a[2], run: +a[3], note: a.slice(4).join('|') }; };
const encMk = (m) => [(+m.kwh).toFixed(3), Math.round(m.ts) || 0, Math.round(m.on), Math.round(m.run), String(m.note || '').replace(/\|/g, '/').slice(0, 40)].join('|');
const marks = () => (EN()?.mk || []).map((id, i) => ({ id, i, m: parseMk(val(id)) }));
let mkEd = null, mkDelI = -1;   // offenes Formular: {i, mode:'now'|'hand', note, kwh, date}
function stOh() {
  const st = stats(); if (!st || st.oh === undefined) return '';
  const thr = +val(EN().oh_w);
  return `<div class="li"><div class="tile s" style="background:var(--onbg);color:var(--on)">${ic('power', 18)}</div><div class="grow"><div style="font-weight:600">${tr.ohRelay}</div></div><div class="tn" style="font-weight:600">${hmin(st.oh)}</div></div>
    <div class="li"><div class="tile s" style="background:var(--sunbg);color:var(--sun)">${ic('bolt', 18)}</div><div class="grow"><div style="font-weight:600">${tr.ohRun}</div><div class="mut">${tr.ohOver} ${isFinite(thr) ? num(thr, 1) : '–'} W</div></div><div class="tn" style="font-weight:600">${hmin(st.ol)}</div></div>`;
}
function mkItem({ i, m }) {
  const st = stats(), price = +val(EN().price);
  const used = st ? st.tot - m.kwh : NaN, days = m.ts ? (Date.now() / 1000 - m.ts) / 86400 : 0;
  const nb = (x) => `<span style="white-space:nowrap">${x}</span>`;
  const lines = [`${tr.mkAt} ${nb(num(m.kwh, 3) + ' kWh')} · ${m.ts ? tr.since + ' ' + nb(dateTxt(m.ts)) : tr.mkNoDate}`];
  if (isFinite(used)) lines.push(`<b>${tr.mkUsed} ${nb(num(Math.max(0, used), 2) + ' kWh')}</b>${isFinite(price) ? ' · ' + nb(eur(Math.max(0, used) * price)) : ''}`);
  if (isFinite(used) && days >= 1) lines.push(`${tr.mkAvg} ${nb(num(Math.max(0, used) / days, 2) + ' kWh')} · ${nb(Math.floor(days) + ' ' + tr.mkDays)}`);
  if (st && m.run >= 0 && st.ol !== undefined) lines.push(`${tr.mkRun} ${hmin(st.ol - m.run)}${m.on >= 0 ? ' · ' + tr.ohRelay + ' ' + hmin(st.oh - m.on) : ''}`);
  return `<div class="li" style="align-items:flex-start"><div class="tile s" style="background:var(--viobg);color:var(--vio)">${ic('map-pin', 18)}</div>
    <div class="grow"><div style="font-weight:600">${esc(m.note || tr.mkName + ' ' + (i + 1))}</div>${lines.map((l) => `<div class="mut tn">${l}</div>`).join('')}</div>
    <div class="row" style="gap:6px"><button class="btn ib" data-mke="${i}" aria-label="${tr.mkEdit}">${ic('pencil', 16)}</button><button class="btn ib" data-mkd="${i}" aria-label="${tr.mkDel}" style="color:var(--off)">${ic('trash', 16)}</button></div></div>
    ${mkDelI === i ? `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${tr.mkDelQ}</span><button class="btn sm" data-mkno="1">${tr.cancel}</button><button class="btn sm d" data-mkyes="${i}">${tr.mkDel}</button></div>` : ''}`;
}
function stMarks() {
  const L = marks(), used = L.filter((x) => x.m);
  const list = used.length ? used.map(mkItem).join('') : `<div class="mut" style="padding:10px 0">${tr.mkNone}</div>`;
  const free = L.some((x) => !x.m);
  return list + (used.length ? `<div class="mut row" style="font-size:13px;padding:6px 0 2px;gap:6px">${ic('info-circle', 13)}<span>${tr.mkPriceNote}</span></div>` : '')
    + (mkEd ? '' : `<div class="li" style="justify-content:center">${free ? `<button class="btn sm" id="mkadd">${ic('circle-plus', 14)} ${tr.mkAdd}</button>` : `<span class="mut">${tr.mkFull}</span>`}</div>`);
}
const todayIso = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
function mkForm() {
  if (!mkEd) return '';
  const st = stats(), e = mkEd;
  return `<div class="card"><div style="font-weight:600">${e.edit ? tr.mkEdit : tr.mkNew}</div>
    <div class="lbl">${tr.mkNote}</div><input type="text" id="mk_note" maxlength="40" value="${esc(e.note)}" placeholder="${esc(tr.mkNotePh)}" style="width:100%;box-sizing:border-box">
    <div class="lbl">${tr.mkVal}</div>
    <div class="g2"><button class="chip ${e.mode === 'now' ? 'a' : ''}" data-mkm="now">${tr.mkNow}</button><button class="chip ${e.mode === 'hand' ? 'a' : ''}" data-mkm="hand">${tr.mkHand}</button></div>
    <div style="margin-top:10px">${e.mode === 'now' ? `<div class="mut tn">${st ? num(st.tot, 3) + ' kWh' : '–'}</div>` : `<div class="row" style="gap:8px"><input type="text" id="mk_kwh" inputmode="decimal" value="${esc(e.kwh)}" style="flex:1"><span class="mut">kWh</span></div>`}</div>
    <div class="lbl">${tr.mkDate}</div><input type="date" id="mk_date" value="${esc(e.date)}" style="width:100%;box-sizing:border-box">
    <div class="mut" id="mk_err" style="color:var(--off)"></div>
    <div class="row" style="gap:8px;margin-top:12px;justify-content:flex-end"><button class="btn sm" id="mk_no">${tr.cancel}</button><button class="btn sm p" id="mk_ok">${ic('device-floppy', 14)} ${tr.mkSave}</button></div></div>`;
}
function rerenderMk() { const f = g('st_mkform'); if (f) f.innerHTML = mkForm(); const l = g('st_mk'); if (l) { l.__h = null; } updStat(); bindMkForm(); }
function bindMkForm() {
  if (!mkEd) return;
  const keep = () => { const n = g('mk_note'), k = g('mk_kwh'), d = g('mk_date'); if (n) mkEd.note = n.value; if (k) mkEd.kwh = k.value; if (d) mkEd.date = d.value; };
  qa('[data-mkm]').forEach((b) => (b.onclick = () => { keep(); mkEd.mode = b.dataset.mkm; if (mkEd.mode === 'hand' && !mkEd.kwh) { const st = stats(); mkEd.kwh = st ? num(st.tot, 3) : ''; } rerenderMk(); }));
  g('mk_no').onclick = () => { mkEd = null; rerenderMk(); };
  g('mk_ok').onclick = () => {
    keep(); const st = stats(), e = mkEd;
    let kwh, on = -1, run = -1;
    if (e.mode === 'now') { if (!st) return; kwh = st.tot; on = st.oh ?? -1; run = st.ol ?? -1; }
    else { kwh = parseFloat(String(e.kwh).replace(',', '.')); if (!isFinite(kwh) || kwh < 0) { g('mk_err').textContent = tr.mkErrVal; return; } if (e.edit && e.orig && Math.abs(e.orig.kwh - kwh) < 0.0005) { on = e.orig.on; run = e.orig.run; } }
    let ts = 0;
    if (e.date) { const [y, mo, d] = e.date.split('-').map(Number); ts = e.date === todayIso() && e.mode === 'now' && !e.edit ? Date.now() / 1000 : new Date(y, mo - 1, d, 0, 0, 0).getTime() / 1000; if (e.edit && e.orig && e.orig.ts && e.date === isoOf(e.orig.ts)) ts = e.orig.ts; }
    const id = EN().mk[e.i], v = encMk({ kwh, ts, on, run, note: e.note.trim() });
    E[id] = { ...(E[id] || {}), value: v }; post(id, 'set', { value: v });
    mkEd = null; rerenderMk();
  };
}
const isoOf = (ts) => { const d = new Date(ts * 1000); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
function bindMk() {
  const a = g('mkadd'); if (a) a.onclick = () => { const f = marks().find((x) => !x.m); if (!f) return; mkEd = { i: f.i, mode: 'now', note: '', kwh: '', date: todayIso() }; mkDelI = -1; rerenderMk(); g('st_mkform')?.scrollIntoView({ block: 'nearest' }); };
  qa('[data-mke]').forEach((b) => (b.onclick = () => { const i = +b.dataset.mke, m = parseMk(val(EN().mk[i])); if (!m) return; mkEd = { i, edit: true, orig: m, mode: 'hand', note: m.note, kwh: num(m.kwh, 3), date: m.ts ? isoOf(m.ts) : '' }; mkDelI = -1; rerenderMk(); }));
  qa('[data-mkd]').forEach((b) => (b.onclick = () => { mkDelI = +b.dataset.mkd; rerenderMk(); }));
  qa('[data-mkno]').forEach((b) => (b.onclick = () => { mkDelI = -1; rerenderMk(); }));
  qa('[data-mkyes]').forEach((b) => (b.onclick = () => { const id = EN().mk[+b.dataset.mkyes]; E[id] = { ...(E[id] || {}), value: '' }; post(id, 'set', { value: '' }); mkDelI = -1; rerenderMk(); }));
}
function updStat() {
  const put = (id, h) => patch(id, h);
  put('st_tiles', stTiles()); put('st_chart', stChart());
  if (g('st_oh')) put('st_oh', stOh());
  if (g('st_mk') && put('st_mk', stMarks())) bindMk();
  if (EN()?.oh_w) syncVal('ohw', val(EN().oh_w));
  const fresh = put('st_cnt', stCounters());
  cntVals.forEach((v, i) => { const el = g('cnt_v' + i); if (el && el.textContent !== v) el.textContent = v; });
  syncVal('price', val(EN()?.price));
  if (!fresh) return;
  qa('[data-rst]').forEach((b) => (b.onclick = () => {
    // Rückfrage direkt unter der Zeile des gedrückten Knopfs (nicht am Seitenende)
    qa('.rconf').forEach((x) => x.remove());
    const k = b.dataset.rst, at = b.closest('.li') || b;
    const c = document.createElement('div'); c.className = 'rconf';
    c.innerHTML = `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${esc(b.dataset.n)}: ${tr.resetQ}</span><button class="btn sm" data-rno>${tr.cancel}</button><button class="btn sm d" data-ryes>${tr.reset}</button></div>`;
    at.after(c);
    c.querySelector('[data-rno]').onclick = () => c.remove();
    c.querySelector('[data-ryes]').onclick = () => { post(EN()[k], 'press'); c.remove(); };
    c.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }));
}
function bindStat() {
  if (!EN()) return;
  qa('[data-sr]').forEach((b) => (b.onclick = () => { stRange = b.dataset.sr; qa('[data-sr]').forEach((x) => x.classList.toggle('a', x.dataset.sr === stRange)); g('st_title').textContent = stRange === 'day' ? tr.powerToday : tr.perDay; updStat(); }));
  bindVal('price', { min: 0, max: 1000, step: 0.01, dec: 3, entity: EN().price });
  if (g('curin')) g('curin').onchange = async () => {
    const i = g('curin'), v = [...i.value.trim()].slice(0, 4).join('');
    if (!v) { i.value = CUR(); return; }
    E[EN().cur] = { ...(E[EN().cur] || {}), value: v, state: v };
    await post(EN().cur, 'set', { value: v }); view();
  };
  if (EN().oh_w) bindVal('ohw', { min: 0.5, max: 3680, step: 0.5, dec: 1, entity: EN().oh_w });
  bindMkForm();
  updStat();
}
function vLog() {
  const filt = [['all', tr.fAll], ['sw', tr.fSw], ['warn', tr.fWarn], ['sys', tr.fSys]];
  const segs = [...(EN() ? [['stat', 'chart-histogram', tr.stats]] : []), ...(info.e.log ? [['ev', 'list-details', tr.events], ['live', 'terminal-2', tr.live]] : [])];
  if (!segs.some((x) => x[0] === logView)) logView = segs[0][0];
  return `<div class="seg" style="grid-template-columns:repeat(${segs.length},1fr)">${segs.map(([k, i, n]) => `<button class="${logView === k ? 'a' : ''}" data-lv="${k}">${ic(i, 16)} ${n}</button>`).join('')}</div>
  ${logView === 'stat' ? vStat() : logView === 'ev'
    ? `<div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap">${filt.map(([k, n]) => `<button class="chip" style="padding:5px 12px;border-radius:20px;font-size:13px" data-ef="${k}" ${evFilter === k ? 'aria-pressed="true"' : ''}>${n}</button>`).join('')}</div>
       <div id="evlist"></div><div class="mut row" style="gap:5px;margin-top:10px">${ic('info-circle', 14)} ${tr.evHint}</div>`
    : `<div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap">${Object.keys(tr.lv).map((k) => `<button class="chip" style="padding:5px 11px;border-radius:20px;font-size:13px" data-lvl="${k}" ${lvOn[k] ? 'aria-pressed="true"' : ''}>${tr.lv[k]}</button>`).join('')}
       <span class="grow"></span><button class="btn ib" id="lpause" aria-label="${livePaused ? tr.resume : tr.pause}">${ic(livePaused ? 'player-play' : 'player-pause', 18)}</button><button class="btn ib" id="lcopy" aria-label="${tr.copy}">${ic('copy', 18)}</button></div>
       <div class="logbox" id="lbox">${liveLines()}</div><div class="mut" id="lmsg" style="margin-top:8px">${livePaused ? tr.pause : 'Live'} · ${tr.liveNote}</div>`}`;
}
function addLog(raw) {
  const t = String(raw).replace(/\x1b\[[0-9;]*m/g, '').replace(/\r/g, '');
  const m = /\[([DIWECV])\]/.exec(t);
  liveBuf.push({ lv: m ? m[1] : 'I', t }); if (liveBuf.length > 400) liveBuf.shift();
  if (tab === 'log' && logView === 'live' && !livePaused && g('lbox')) {
    const b = g('lbox'), atEnd = b.scrollHeight - b.scrollTop - b.clientHeight < 40;
    b.innerHTML = liveLines(); if (atEnd) b.scrollTop = b.scrollHeight;
  }
}

// ---------- Setup ----------
function updPlugSet() {
  const e = info.e;
  qa('[data-rmode]').forEach((b) => { if (Date.now() < (+b.dataset.busy || 0)) return; const a = val(e.restore) === b.dataset.rmode; b.classList.toggle('a', a); if (a) b.setAttribute('aria-pressed', 'true'); else b.removeAttribute('aria-pressed'); });
  const k = g('blk'); if (k) { const on = !!val(e.btn_lock); k.classList.toggle('a', on); k.setAttribute('aria-checked', on); }
}
function bindPlugSet() {
  const e = info.e;
  qa('[data-rmode]').forEach((b) => (b.onclick = () => { qa('[data-rmode]').forEach((x) => { x.classList.remove('a'); x.removeAttribute('aria-pressed'); x.dataset.busy = Date.now() + 2500; }); b.classList.add('a'); b.setAttribute('aria-pressed', 'true'); post(e.restore, 'set', { option: b.dataset.rmode }); }));
  updPlugSet();
  const k = g('blk'); if (k) k.onclick = () => { const on = !val(e.btn_lock); k.classList.toggle('a', on); k.setAttribute('aria-checked', on); post(e.btn_lock, on ? 'turn_on' : 'turn_off'); };
}
function dynVal(k) {
  const e = info.e, l = loc();
  switch (k) {
    case 'loc': {
      if (!l) return `<div style="font-size:20px;font-weight:600;color:var(--tx3)">${tr.notSet}</div>`;
      const n = val(e.locname);
      return `<div style="font-size:22px;font-weight:600">${esc(n || `${num(l.la, 2)}°, ${num(l.lo, 2)}°`)}</div><div class="mut tn">${num(Math.abs(l.la), 4)}° ${l.la >= 0 ? 'N' : 'S'}, ${num(Math.abs(l.lo), 4)}° ${l.lo >= 0 ? (lang === 'de' ? 'O' : 'E') : 'W'}</div>`;
    }
    case 'sun': {
      if (!l) return '';
      const r = sunMin(true, l.la, l.lo), s = sunMin(false, l.la, l.lo);
      return r < 0 ? tr.polar : `<div class="tn" style="text-align:right;font-size:13px;color:var(--tx2);line-height:1.7"><div class="row" style="gap:4px;justify-content:flex-end"><span style="color:var(--sun)">${ic('sunrise', 14)}</span>${hm(r)}</div><div class="row" style="gap:4px;justify-content:flex-end"><span style="color:var(--set)">${ic('sunset-2', 14)}</span>${hm(s)}</div></div>`;
    }
    case 'hw': return esc(info.hwn || '');
    case 'firmware': {
      // "2026.11.2 Dec 15 2026, 19:10:12" -> "Suite 1.7.0" / "ESPHome 2026.11.2 · 15.12.26 19:10"
      const t = stateTxt(e.firmware); if (!t && !info.v) return '–';
      const M = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
      const m = /^(\S+)\s+\(?(\w{3})\s+(\d+)\s+(\d{4}),?\s+(\d+:\d+)/.exec(t || '');
      const p = (n) => String(n).padStart(2, '0');
      const esp = m ? `ESPHome ${esc(m[1])} · ${p(m[3])}.${p(M[m[2]] || 0)}.${m[4].slice(2)} ${m[5]}` : esc(t || '');
      return (info.v ? 'Suite ' + esc(info.v) : '') + (esp ? `<br><span style="font-size:12px;color:var(--tx3)">${esp}</span>` : '');
    }
    case 'ip': return esc(stateTxt(e.ip) ?? '–');
    case 'ssid': return esc(stateTxt(e.ssid) ?? '–');
    case 'wifi': return val(e.wifi) !== undefined ? Math.round(val(e.wifi)) + ' dBm' : '–';
    case 'wifi_ap': { const t = stateTxt(e.wifi_ap); if (!t) return '–'; const [b, c] = t.split('|'); return esc(b) + (c ? ' · ' + tr.chn + ' ' + esc(c) : ''); }
    case 'uptime': { const u = +val(e.uptime); if (!isFinite(u)) return '–'; const d = Math.floor(u / 86400), h = Math.floor(u % 86400 / 3600), m = Math.floor(u % 3600 / 60); return (d ? d + ' d ' : '') + h + ' h ' + m + ' min'; }
    case 'cal': return esc(stateTxt(e.calibration) ?? '–');
    case 'accst': { const a = ainfo(); if (!a) return ''; const m = accMode(a); return m === 'off' ? tr.pwOffTxt : m === 'yaml' ? tr.pwYamlTxt : tr.pwOnTxt + ' ' + esc(accUser(a)); }
    case 'hast': { const a = ainfo(); if (!a) return ''; return !a.use ? tr.haOffTxt : a.ha === 2 ? (a.conn ? tr.haPairedConn : tr.haPairedTxt) : a.ha === 3 ? tr.haClosedTxt : tr.haReadyTxt.replace('{n}', a.win); }
    case 'limit': return val(e.overload_limit) !== undefined ? num(val(e.overload_limit), 0) + ' W' : '–';
    default: return '';
  }
}
const sec = (id, icon, col, title, body, extra = '') => `<div class="card hc" id="${id}" style="--k:var(--${col})"><div class="row hd" style="gap:10px"><div class="tile s" style="background:var(--${col}bg);color:var(--${col})">${ic(icon, 18)}</div><span class="grow hdt">${title}</span>${extra}</div>${body}</div>`;
function vSetup() {
  const e = info.e, theme = store.get('theme', 'auto'), chs = info.ch || [], limE = E[e.overload_limit], lim = val(e.overload_limit);
  const devRows = [['hw', 'plug', tr.hwRow, info.hwn], ['firmware', 'upload', tr.firmware, e.firmware], ['ip', 'world', tr.ip, e.ip], ['ssid', 'wifi', tr.wifi, e.ssid],
    ['wifi', 'wifi', tr.signal, e.wifi], ['wifi_ap', 'access-point', tr.apRow, e.wifi_ap], ['uptime', 'hourglass', tr.uptime, e.uptime], ['cal', 'bolt', tr.calibration, e.calibration]].filter((r) => r[3]);
  const btns = [['restart', 'refresh', tr.restart], ['safe_mode', 'shield-check', tr.safeMode], ['factory_reset', 'alert-triangle', tr.factory]].filter((b) => e[b[0]]);
  return (chs.length === 1 ? sec('sec-name', 'pencil', 'ac', tr.plugName, `<div class="mut" style="margin-bottom:10px">${tr.plugNameSub}</div>
    <div class="row" style="gap:8px"><input type="text" maxlength="32" id="chn0" value="${esc(ownName())}" placeholder="${esc(info.name || 'Plug')}" style="flex:1"><button class="btn ib" data-chsave="0" aria-label="${tr.save}">${ic('check', 18)}</button></div>
    <div class="mut" id="chnmsg" style="margin-top:6px"></div>`) : '')
  + sec('sec-loc', 'map-pin', 'vio', tr.location, `
    <div class="row" style="margin-top:12px;align-items:center"><div class="grow" data-v="loc"></div><div data-v="sun"></div></div>
    <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.autoName}</span></div>
    <div class="lbl">${ic('search', 14)} ${tr.search}</div>
    <div class="row" style="gap:8px"><input type="text" id="q" placeholder="38820 Halberstadt" autocomplete="off"><button class="btn" id="qgo">${tr.searchBtn}</button></div>
    <div id="qres"></div><div class="mut" style="margin-top:6px">${tr.searchHint}</div>
    <button class="btn w" id="gps" style="margin-top:14px">${ic('current-location', 18)} ${tr.useGps}</button><div id="gpsmsg"></div>
    <div class="lbl">${ic('pencil', 14)} ${tr.manual}</div>
    <div class="g2"><input type="number" id="mlat" step="0.0001" placeholder="${tr.lat} 51.95"><input type="number" id="mlon" step="0.0001" placeholder="${tr.lon} 11.60"></div>
    <div class="err" id="merr"></div><button class="btn w" id="msave" style="margin-top:8px">${ic('device-floppy', 18)} ${tr.save}</button>`)
  + sec('sec-look', 'moon-stars', 'ac', tr.appearance, `
    <div class="g3" style="margin-top:12px">${[['auto', tr.auto, 'sparkles'], ['light', tr.light, 'sun'], ['dark', tr.dark, 'moon-stars']].map(([k, n, i]) => `<button class="chip" data-theme="${k}" ${theme === k ? 'aria-pressed="true"' : ''}>${ic(i, 15)} ${n}</button>`).join('')}</div>
    <div class="lbl">${ic('typography', 14)} ${tr.fontSize}</div>
    <div class="g3">${[['s', tr.fsS], ['m', tr.fsM], ['l', tr.fsL]].map(([k, n], j) => `<button class="chip" data-fs="${k}" ${store.get('fs', 'm') === k ? 'aria-pressed="true"' : ''}><span style="font-size:${13 + 3 * j}px;font-weight:700">A</span> ${n}</button>`).join('')}</div>
    <div class="lbl">${ic('language', 14)} ${tr.language}</div>
    <div class="g2">${[['de', 'Deutsch'], ['en', 'English']].map(([k, n]) => `<button class="chip" data-lang="${k}" ${lang === k ? 'aria-pressed="true"' : ''}>${n}</button>`).join('')}</div>`)
  + (chs.length > 1 ? sec('sec-ch', 'plug', 'tog', tr.channelNames, chs.map((c, i) => `<div class="row" style="margin-top:10px;gap:8px"><input type="text" maxlength="32" id="chn${i}" value="${esc(chName(c))}"><button class="btn ib" data-chsave="${i}" aria-label="${tr.save}">${ic('check', 18)}</button></div>`).join('')) : '')
  + (limE ? sec('sec-limit', 'shield-check', 'on', tr.ovlLimit, `
    <div class="vrow"><div class="lbl">${tr.limitLbl}</div>${valIn('olv', lim !== undefined ? Math.round(lim) : NaN, 'W', 0)}</div>
    <input type="range" id="olim" min="${limE.min_value ?? 100}" max="${limE.max_value ?? 4000}" step="50" value="${lim !== undefined ? Math.round(lim) : 2300}" style="margin-top:12px;accent-color:var(--on)" aria-label="${tr.ovlLimit}">
    <div class="row tn mut" style="justify-content:space-between"><span>${limE.min_value ?? 100} W</span><span>${limE.max_value ?? 4000} W</span></div>
    <div class="mut" id="olmsg" style="margin-top:4px;min-height:18px"></div>
    ${has(e.overload_delay) ? `<div class="vrow"><div class="lbl">${ic('hourglass', 14)} ${tr.delayLbl}</div>${valIn('odl', +val(e.overload_delay), 's', 0)}</div>
    <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.ovlDelayHint}</span></div>` : ''}`) : '')
  + (has(e.restore) || has(e.btn_lock) ? sec('sec-plug', 'plug', 'tog', tr.plugSet, `
    ${has(e.restore) ? `<div class="lbl">${ic('power', 14)} ${tr.rsTitle}</div>
    <div class="g2">${Object.keys(tr.rs).map((k) => `<button class="chip" data-rmode="${k}" ${val(e.restore) === k ? 'aria-pressed="true"' : ''}>${tr.rs[k]}</button>`).join('')}</div>
    <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.rsHint}</span></div>` : ''}
    ${has(e.btn_lock) ? `<div class="row" style="gap:10px;margin-top:16px;padding-top:12px;border-top:1px solid var(--bd)"><div class="grow"><div style="font-weight:600">${tr.btnLock}</div><div class="mut">${tr.btnLockSub}</div></div>
      <button class="sw ${val(e.btn_lock) ? 'a' : ''}" id="blk" role="switch" aria-checked="${!!val(e.btn_lock)}" aria-label="${tr.btnLock}"></button></div>` : ''}`) : '')
  + ((has(e.ha_s) && has(e.ha_w)) || AC() ? sec('sec-ha', 'home', 'ac', tr.haTitle, `
    ${AC() ? `<div class="grp" style="--gc:var(--tog)"><div class="grph">${ic('plug-connected', 16)} ${tr.haConn}</div><div id="habody"></div></div>` : ''}
    ${has(e.ha_s) && has(e.ha_w) ? `<div class="grp" style="--gc:var(--on)"><div class="grph">${ic('arrows-exchange', 16)} ${tr.haTraffic}</div>
    <div class="vrow"><div class="lbl">${tr.haS}</div>${valIn('has', +val(e.ha_s), 's', 0)}</div>
    <div class="vrow"><div class="lbl">${tr.haW}</div>${valIn('haw', +val(e.ha_w), 'W', 0)}</div>
    <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.haHint}</span></div></div>` : ''}`) : '')
  + (devRows.length ? sec('sec-dev', 'info-circle', 'tog', tr.device, devRows.map(([k, i, n]) => `<div class="li"><span style="color:var(--tx3)">${ic(i, 18)}</span><span class="grow" style="white-space:nowrap">${n}</span><span class="sub" data-v="${k}" style="text-align:right;min-width:0;overflow-wrap:anywhere;line-height:1.35"></span></div>`).join('')
    + (has(e.wifi_tx) && !AC() ? `<div class="vrow"><div class="lbl">${ic('antenna', 14)} ${tr.txLbl}</div>${valIn('wtx', +val(e.wifi_tx), 'dB', 1)}</div>
    <div class="mut row" style="gap:5px;margin-top:8px;align-items:flex-start">${ic('info-circle', 14)}<span>${tr.txHint}</span></div>` : '')
    + (has(e.cal_in) ? `<div class="lbl" style="margin-top:16px">${ic('adjustments', 14)} ${tr.calIn}</div>
    <div class="row" style="gap:8px;margin-top:6px"><input type="text" maxlength="255" id="calin" placeholder="&quot;calib_coefficient0&quot;:&quot;1,1,[…],[…]&quot;" style="flex:1;font-family:monospace;font-size:13px" autocomplete="off" spellcheck="false"><button class="btn ib" id="calsave" aria-label="${tr.save}">${ic('check', 18)}</button></div>
    <div class="mut" id="calmsg" style="margin-top:6px">${tr.calInSub}</div>
    <div id="callist"></div>
    <label class="btn sm" style="margin-top:10px;display:inline-flex;gap:6px;cursor:pointer">${ic('file-search', 16)} ${tr.calFile}<input type="file" id="calfile" multiple style="display:none"></label>
    <div class="mut" style="margin-top:6px;font-size:13px">${esc(tr.calFileSub)}</div>
    ${info.mac ? `<div class="mut" style="margin-top:4px;font-size:13px">${tr.calMac} <b style="font-family:monospace;color:var(--tx)">${esc(info.mac.toLowerCase().replace(/:/g, '-'))}</b></div>` : ''}` : '')) : '')
  + (AC() ? sec('sec-access', 'shield-lock', 'vio', tr.accTitle, '<div id="accbody"></div>') : '')
  + sec('sec-fw', 'upload', 'sun', tr.update, `
    <input type="file" id="fw" accept=".bin,.bin.gz" style="margin-top:12px;font-size:14px;color:var(--tx2);width:100%">
    <button class="btn w" id="fwgo" style="margin-top:8px">${ic('upload', 18)} ${tr.upload}</button><div class="mut" id="fwmsg" style="margin-top:6px"></div><div id="fwnew"></div>`)
  + (btns.length ? `<div class="card"><div class="g3">${btns.map(([k, i, n]) => `<button class="chip" data-btn="${k}" style="flex-direction:column;padding:12px 4px;gap:6px">${ic(i, 20)}${n}</button>`).join('')}</div><div id="bconf"></div></div>` : '');
}

// ---------- Ereignisse der Oberfläche ----------
function bindDyn() {
  qa('[aria-pressed="true"]').forEach((b) => b.classList.add('a'));
  qa('[data-accx]').forEach((b) => (b.onclick = () => { store.set('hintAcc', '1'); refresh(); }));
  qa('[data-tg]').forEach((b) => (b.onclick = () => post(info.ch[+b.dataset.tg].s, 'toggle')));
  qa('[data-goto]').forEach((b) => (b.onclick = () => go('setup', b.dataset.goto, b.dataset.focus)));
  qa('[data-goplan]').forEach((b) => (b.onclick = () => { go('plan'); setTimeout(() => g('autosec')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); }));
  qa('[data-next]').forEach((b) => (b.onclick = () => { const s = +b.dataset.next; go('plan'); if (s >= 0) openEditor(s); }));
  qa('[data-reon]').forEach((b) => (b.onclick = (ev) => { ev.stopPropagation(); post(info.ch[0].s, 'turn_on'); }));
  qa('[data-master]').forEach((b) => (b.onclick = () => post(info.f.timer.master, val(info.f.timer.master) === false ? 'turn_on' : 'turn_off')));
  qa('[data-en]').forEach((b) => (b.onclick = () => { const i = +b.dataset.en, t = slots()[i]; if (!t) return; t.en = t.en ? 0 : 1; post(tIds()[i], 'set', { value: encT(t) }); }));
  qa('[data-ed]').forEach((b) => (b.onclick = () => openEditor(+b.dataset.ed)));
  qa('[data-del]').forEach((b) => (b.onclick = () => { delAsk = +b.dataset.del; refresh(); }));
  qa('[data-delno]').forEach((b) => (b.onclick = () => { delAsk = -1; refresh(); }));
  qa('[data-delyes]').forEach((b) => (b.onclick = () => { const i = +b.dataset.delyes; delAsk = -1; post(tIds()[i], 'set', { value: '' }); if (edSlot === i) ed = null; rerenderEditor(); }));
  qa('[data-add]').forEach((b) => (b.onclick = () => openEditor(-1)));
}
function bindEditor() {
  if (!ed) return;
  const q = (s) => qa('#editor ' + s);
  q('[data-act]').forEach((b) => (b.onclick = () => { ed.act = +b.dataset.act; rerenderEditor(); }));
  q('[data-mode]').forEach((b) => (b.onclick = () => { ed.mode = +b.dataset.mode; rerenderEditor(); }));
  q('[data-day]').forEach((b) => (b.onclick = () => { ed.days ^= 1 << +b.dataset.day; edErr = ''; rerenderEditor(); }));
  q('[data-days]').forEach((b) => (b.onclick = () => { ed.days = +b.dataset.days; edErr = ''; rerenderEditor(); }));
  q('[data-dir]').forEach((b) => (b.onclick = () => { ed.dir = +b.dataset.dir; rerenderEditor(); }));
  q('[data-ch]').forEach((b) => (b.onclick = () => { ed.mask ^= 1 << (+b.dataset.ch - 1); edErr = ''; rerenderEditor(); }));
  q('[data-chall]').forEach((b) => (b.onclick = () => { ed.mask = info.ch.reduce((m, c) => m | (1 << (c.n - 1)), 0); edErr = ''; rerenderEditor(); }));
  q('[data-chnone]').forEach((b) => (b.onclick = () => { ed.mask = 0; rerenderEditor(); }));
  if (g('etime')) g('etime').oninput = (e) => { if (e.target.value) { ed.min = toMin(e.target.value); edWindow(); } };
  if (g('eminus')) g('eminus').onclick = () => { ed.off = Math.max(-120, ed.off - 5); edWindow(); };
  if (g('eplus')) g('eplus').onclick = () => { ed.off = Math.min(120, ed.off + 5); edWindow(); };
  q('[data-q]').forEach((b) => (b.onclick = () => { ed.off = +b.dataset.q; edWindow(); }));
  g('ernd').oninput = (e) => { ed.rnd = +e.target.value; edWindow(); };
  q('[data-cancel]').forEach((b) => (b.onclick = () => { ed = null; edErr = ''; rerenderEditor(); }));
  q('[data-save]').forEach((b) => (b.onclick = async () => {
    if (!ed.days) { edErr = tr.needDay; g('eerr').textContent = edErr; return; }
    if ((info.ch || []).length > 1 && !ed.mask) { edErr = tr.needCh; g('eerr').textContent = edErr; return; }
    b.disabled = true;
    try { await post(tIds()[edSlot], 'set', { value: encT(ed) }); ed = null; edErr = ''; rerenderEditor(); } catch (err) { b.disabled = false; g('eerr').textContent = tr.disconnected; }
  }));
}
function bindLog() {
  qa('[data-lv]').forEach((b) => (b.onclick = () => { logView = b.dataset.lv; view(); if (logView === 'live' && g('lbox')) g('lbox').scrollTop = g('lbox').scrollHeight; }));
  qa('[data-ef]').forEach((b) => (b.onclick = () => { evFilter = b.dataset.ef; view(); }));
  qa('[data-lvl]').forEach((b) => (b.onclick = () => { lvOn[b.dataset.lvl] = !lvOn[b.dataset.lvl]; view(); g('lbox').scrollTop = g('lbox').scrollHeight; }));
  if (g('lpause')) g('lpause').onclick = () => { livePaused = !livePaused; view(); g('lbox').scrollTop = g('lbox').scrollHeight; };
  if (g('lcopy')) g('lcopy').onclick = async () => {
    const txt = liveBuf.filter((l) => lvOn[l.lv] !== false).map((l) => l.t).join('\n');
    try { await navigator.clipboard.writeText(txt); } catch (err) {
      const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e2) { /* egal */ } ta.remove();
    }
    g('lmsg').textContent = tr.copied;
  };
}
function bindSetup() {
  const e = info.e;
  bindPlugSet();
  const setLoc = async (la, lo, name) => {
    if (!name) {   // Ortsname nachschlagen (braucht Internet im Browser, sonst ohne Namen)
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&accept-language=${lang}&lat=${(+la).toFixed(5)}&lon=${(+lo).toFixed(5)}`);
        const j = await r.json(), a = j.address || {};
        name = a.village || a.town || a.city || a.municipality || a.county || '';
      } catch (err) { name = ''; }
    }
    await post(e.lat, 'set', { value: (+la).toFixed(4) }); await post(e.lon, 'set', { value: (+lo).toFixed(4) });
    if (e.locname) await post(e.locname, 'set', { value: (name || '').slice(0, 48) });
  };
  const ok = (el) => { el.innerHTML = `<div class="mut row" style="gap:5px;margin-top:8px;color:var(--on)">${ic('check', 14)} ${tr.saved}</div>`; };
  g('qgo').onclick = async () => {
    const q = g('q').value.trim(), r = g('qres'); if (!q) return;
    r.innerHTML = `<div class="mut" style="margin-top:8px">${tr.loading}</div>`;
    try {
      const res = await fetch('https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&accept-language=' + lang + '&q=' + encodeURIComponent(q));
      const list = await res.json();
      if (!list.length) { r.innerHTML = `<div class="mut" style="margin-top:8px">${tr.noResults}</div>`; return; }
      r.innerHTML = list.map((x, i) => `<div class="res" data-pick="${i}"><span style="color:var(--vio)">${ic('map-pin', 16)}</span><span>${esc(x.display_name)}</span></div>`).join('');
      qa('[data-pick]', r).forEach((d) => (d.onclick = async () => {
        const x = list[+d.dataset.pick], a = x.address || {};
        const name = a.village || a.town || a.city || a.municipality || a.hamlet || a.suburb
          || String(x.display_name).split(',').map((t) => t.trim()).find((t) => t && !/^\d+$/.test(t)) || '';
        await setLoc(x.lat, x.lon, name); ok(r);
      }));
    } catch (err) { r.innerHTML = `<div class="err">${tr.searchFail}</div>`; }
  };
  g('q').onkeydown = (ev) => { if (ev.key === 'Enter') g('qgo').click(); };
  g('gps').onclick = () => {
    const m = g('gpsmsg'), fail = () => { m.innerHTML = `<div class="banner" style="background:var(--sunbg);color:var(--sun);font-size:14px">${ic('alert-triangle')} ${tr.gpsFail}</div>`; };
    if (!navigator.geolocation || !window.isSecureContext) { fail(); return; }
    navigator.geolocation.getCurrentPosition(async (p) => { await setLoc(p.coords.latitude, p.coords.longitude, ''); ok(m); }, fail, { timeout: 10000 });
  };
  g('msave').onclick = async () => {
    const la = parseFloat(g('mlat').value), lo = parseFloat(g('mlon').value), er = g('merr');
    if (!isFinite(la) || !isFinite(lo) || la < -90 || la > 90 || lo < -180 || lo > 180 || (la === 0 && lo === 0)) { er.textContent = tr.badCoords; return; }
    er.textContent = ''; await setLoc(la, lo, ''); ok(er);
  };
  ['mlat', 'mlon'].forEach((id) => (g(id).oninput = () => { g('merr').textContent = ''; }));
  qa('[data-theme]').forEach((b) => (b.onclick = () => { store.set('theme', b.dataset.theme); applyTheme(); head(); view(); }));
  qa('[data-lang]').forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
  qa('[data-fs]').forEach((b) => (b.onclick = () => { store.set('fs', b.dataset.fs); applyZoom(); view(); }));

  qa('[data-chsave]').forEach((b) => (b.onclick = async () => {
    const i = +b.dataset.chsave, v = g('chn' + i).value.trim().slice(0, 32); if (!v && info.ch.length > 1) return;
    E[info.ch[i].t] = { ...(E[info.ch[i].t] || {}), value: v }; head();
    await post(info.ch[i].t, 'set', { value: v }); b.style.color = 'var(--on)';
    const m = g('chnmsg'); if (m) m.textContent = v ? tr.nameSaved : tr.nameReset;
  }));
  if (g('olim')) {
    const lim = E[e.overload_limit], mn = lim.min_value ?? 100, mx = lim.max_value ?? 4000;
    bindVal('olv', { min: mn, max: mx, step: 10, dec: 0, entity: e.overload_limit, onShow: (v) => { g('olim').value = v; g('olmsg').textContent = ''; }, onSet: () => ok(g('olmsg')) });
    g('olim').oninput = () => VI.olv.set(+g('olim').value);
  }
  if (g('odl')) bindVal('odl', { min: 1, max: 60, step: 1, dec: 0, entity: info.e.overload_delay });
  const calOk = (v) => { const n = (v.includes('calib_coefficient0') ? (v.split('calib_coefficient0":"')[1] || '').split('"')[0] : v).split(/[,\[\]\s"]+/).filter((x) => x !== ''); return n.length === 20 && !n.some((x) => isNaN(+x)); };
  if (g('calfile')) g('calfile').onchange = async (ev) => {
    // Backup-Datei nur im Browser durchsuchen; zur Dose geht allein die gefundene Zeile (nach ✓)
    const m = g('calmsg'), L = g('callist'), hits = new Set(); L.innerHTML = '';
    for (const f of ev.target.files) {
      const t = new TextDecoder('latin1').decode(await f.arrayBuffer());
      for (const x of t.matchAll(/"calib_coefficient0":"[^"]{1,250}"/g)) if (calOk(x[0])) hits.add(x[0]);
    }
    ev.target.value = '';
    const H = [...hits];
    if (!H.length) { m.textContent = tr.calNone; m.style.color = 'var(--off)'; return; }
    if (H.length === 1) { g('calin').value = H[0]; m.textContent = tr.calFound; m.style.color = 'var(--on)'; return; }
    m.textContent = tr.calMany; m.style.color = '';
    L.innerHTML = H.map((h, i) => `<button class="btn sm" data-calpick="${i}" style="display:block;width:100%;text-align:left;margin-top:6px;font-family:monospace;font-size:12px;overflow-wrap:anywhere;white-space:normal">${esc(h)}</button>`).join('');
    qa('[data-calpick]').forEach((b) => (b.onclick = () => { g('calin').value = H[+b.dataset.calpick]; L.innerHTML = ''; m.textContent = tr.calFound; m.style.color = 'var(--on)'; }));
  };
  if (g('calsave')) g('calsave').onclick = async () => {
    const v = g('calin').value.trim(), m = g('calmsg');
    if (!v || !calOk(v)) { m.textContent = tr.calBad; m.style.color = 'var(--off)'; return; }
    await post(e.cal_in, 'set', { value: v }); g('calin').value = ''; m.textContent = tr.calOk; m.style.color = 'var(--on)';
  };
  if (g('wtx')) bindVal('wtx', { min: 8.5, max: 20, step: 0.5, dec: 1, entity: info.e.wifi_tx });
  if (g('has')) bindVal('has', { min: 1, max: 60, step: 1, dec: 0, entity: info.e.ha_s });
  if (g('haw')) bindVal('haw', { min: 0, max: 50, step: 1, dec: 0, entity: info.e.ha_w });
  if (AC()) { updAccess(true); checkNew(); }
  g('fwgo').onclick = () => {
    const f = g('fw').files[0], m = g('fwmsg'), btn = g('fwgo'); if (!f) { m.textContent = tr.chooseFile; return; }
    const e = info.e, before = String(val(e.firmware) || '');
    const say = (icon, t) => { m.innerHTML = `<span class="row" style="gap:6px;align-items:flex-start">${icon ? ic(icon, 15) : ''}<span>${t}</span></span>`; };
    btn.disabled = true;
    if (ES) { ES.close(); ES = null; }          // Live-Verbindung trennen: mehr Luft für den Upload
    const fd = new FormData(); fd.append('update', f, f.name);
    const x = new XMLHttpRequest(); x.open('POST', '/update'); x.timeout = 180000;
    let sent = false, done = false;
    const installing = () => { if (!sent) { sent = true; say('hourglass', tr.installing); } };
    x.upload.onprogress = (ev) => { if (!ev.lengthComputable) return; const p = Math.round(ev.loaded / ev.total * 100); if (p >= 100) installing(); else say('upload', `${tr.uploading} ${p} %`); };
    x.upload.onload = installing;
    const failed = () => { say('alert-triangle', tr.uploadFail); btn.disabled = false; connect(); };
    const finish = (ok) => { if (done) return; done = true; if (ok === false) failed(); else waitBack(before, say, btn); };
    x.onload = () => finish(x.status === 200 && !/fail/i.test(x.responseText || '') ? true : false);
    x.onerror = x.ontimeout = () => finish(sent ? null : false);   // nach 100 %: Antwort beim Neustart verloren -> nachsehen
    say('upload', tr.uploading); x.send(fd);
  };
  qa('[data-btn]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.btn, n = b.textContent.trim(), c = g('bconf');
    c.innerHTML = `<div class="banner" style="background:var(--offbg);color:var(--off)">${ic('alert-triangle')}<span class="grow">${esc(n)}: ${tr.confirm}</span><button class="btn sm" id="bno">${tr.cancel}</button><button class="btn sm d" id="byes">${tr.yes}</button></div>`;
    g('bno').onclick = () => { c.innerHTML = ''; };
    g('byes').onclick = () => { post(info.e[k], 'press'); c.innerHTML = ''; };
  }));
}
function bind() {
  bindDyn();
  if (tab === 'plan') { bindEditor(); edWindow(); bindAuto(); }
  if (tab === 'sim') bindSim();
  if (tab === 'log') { bindLog(); if (logView === 'stat') bindStat(); }
  if (tab === 'setup') bindSetup();
}

// ---------- Start ----------
let rq = 0;
// Geräteinfo: "Plug Info" (Grunddaten) + je Funktion ein Eintrag "Plug F <name>" (fk = Liste der Namen).
// Ältere Firmware (bis 1.5.x) liefert alles in "Plug Info" unter f.
const FPRE = 'text_sensor/Plug F ';
let infoRaw = null;
function infoReady() {
  if (!infoRaw) return;
  const n = { ...infoRaw, f: { ...(infoRaw.f || {}) } };
  if (Array.isArray(infoRaw.fk)) {
    for (const k of infoRaw.fk) { const v = val(FPRE + k); if (!v) return; try { n.f[k] = JSON.parse(v); } catch (e) { return; } }
  }
  const first = !info; info = n;
  if (first) {
    shell();
    // nach F5: gleiche Seite, gleiche Stelle
    // Die Seite wächst noch, während Werte nachkommen: bis zu 3 s nachziehen, bis die Stelle erreicht ist
    // oder du selbst scrollst. Solange wird die Position nicht überschrieben.
    // Abschnitte, die erst mit den Werten der Dose erscheinen, werden in den ersten Sekunden nachgezeichnet
    // (sonst fehlen z. B. Überlastgrenze und Steckdosen-Einstellungen, wenn Setup direkt geladen wird).
    const y = +SS.get('y') || 0; let restoring = y > 0, touched = false, tries = 0;
    const stop = () => { restoring = false; touched = true; };
    ['wheel', 'touchstart', 'keydown', 'mousedown', 'click', 'input', 'change'].forEach((ev) => window.addEventListener(ev, stop, { once: true, passive: true, capture: true }));
    const pull = () => { if (!restoring) return; window.scrollTo(0, y); if (Math.abs(window.scrollY - y) < 4 || ++tries > 20) restoring = false; else setTimeout(pull, 150); };
    [400, 1200, 2500].forEach((t) => setTimeout(() => { if (!touched && tab !== 'start') { view(); pull(); } }, t));
    if (restoring) pull();
    let tm = 0; window.addEventListener('scroll', () => { if (restoring) return; clearTimeout(tm); tm = setTimeout(() => SS.set('y', Math.round(window.scrollY)), 200); }, { passive: true });
  }
}
function onState(d) {
  if (!d || !d.id) return;
  E[d.id] = { ...(E[d.id] || {}), ...d };
  if (info && d.id === info.f?.energy?.stats) statsAt = Date.now();
  if (d.id === 'text_sensor/Plug Info' && d.value) {
    try { infoRaw = JSON.parse(d.value); } catch (e) { /* unvollständig */ }
    infoReady(); return;
  }
  if (d.id.startsWith(FPRE)) {   // Beschreibung einer Funktion (ab 1.6.0 eigene Einträge, ESPHome kappt große Antworten)
    if (info && Array.isArray(info.fk)) { const k = d.id.slice(FPRE.length); try { info.f[k] = JSON.parse(d.value); } catch (e) { /* unvollständig */ } navBar(); view(); }
    else infoReady();
    return;
  }
  if (info && AC() && d.id === AC().msg) onAccMsg(d.value);
  if (info && AC() && d.id === AC().info && modeNow() !== curMode) { navBar(); view(); }
  if (info && d.id === info.e?.log) { if (tab === 'log') markSeen(); navBar(); }
  if (info && d.id === info.f?.presence?.info) { const t0 = tab; navBar(); if (tab !== t0) view(); }
  if (!rq) rq = setTimeout(() => { rq = 0; if (info) refresh(); }, 150);
}
let ES = null;
// Nach dem Upload: warten, bis die Dose wieder erreichbar ist, und die Firmware vorher/nachher vergleichen
async function waitBack(before, say, btn) {
  const e = info.e, t0 = Date.now();
  say('hourglass', tr.restarting);
  const get = async (id) => { const c = new AbortController(), to = setTimeout(() => c.abort(), 2500); try { const r = await fetch(url(id), { signal: c.signal, cache: 'no-store' }); return r.ok ? await r.json() : null; } catch (x) { return null; } finally { clearTimeout(to); } };
  await new Promise((r) => setTimeout(r, 4000));
  let wentAway = false;
  while (Date.now() - t0 < 90000) {
    const fw = e.firmware ? await get(e.firmware) : null;
    if (!fw) wentAway = true;
    else {
      const now = String(fw.value ?? fw.state ?? '');
      const up = e.uptime ? await get(e.uptime) : null, upS = up ? +(up.value ?? up.state) : NaN;
      const restarted = wentAway || (isFinite(upS) && upS < 120);
      if (now && now !== before) { say('check', tr.updOk.replace('{v}', esc(now))); setTimeout(() => location.reload(), 3000); return; }
      if (restarted) { say('info-circle', tr.updSame); setTimeout(() => location.reload(), 3000); return; }
      if (Date.now() - t0 > 30000) { say('alert-triangle', tr.updNoChange); btn.disabled = false; connect(); return; }
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  say('alert-triangle', tr.updLost); btn.disabled = false; connect();
}
function connect() {
  const es = new EventSource('/events'); ES = es;
  es.addEventListener('state', (ev) => { try { onState(JSON.parse(ev.data)); } catch (e) { /* ignorieren */ } });
  es.addEventListener('log', (ev) => addLog(ev.data));
  es.onopen = () => { if (!online) { online = true; head(); } };
  es.onerror = () => { online = false; head(); };
}
async function start() {
  // ESPHome liefert keine Viewport-Angabe mit: ohne sie zeigt das Handy die Seite winzig an
  if (!document.querySelector('meta[name=viewport]')) {
    const m = document.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    document.head.appendChild(m);
  }
  const sl = store.get('lang', '');
  lang = sl || ((navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en');
  tr = T[lang]; applyTheme(); applyZoom();
  let rz = 0; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(applyZoom, 150); });
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { applyTheme(); head(); });
  shell();
  try {
    const r = await fetch(url('text_sensor/Plug Info')); if (r.ok) onState(await r.json());
    for (const k of infoRaw?.fk || []) { const q = await fetch(url(FPRE + k)); if (q.ok) onState(await q.json()); }
  } catch (e) { /* kommt über /events */ }
  connect();
  setInterval(() => { if (info && (tab === 'plan' || tab === 'start')) refresh(); }, 60000);   // Sonnenbogen und Zeiten
  setInterval(() => {   // Countdowns sekündlich
    if (!info || !EN()) return;
    if (tab === 'start') { updChips(); updQtRow(); if (qtOpen && liveLeft('ql') >= 0) renderQt(); }
    if (tab === 'plan') updAuto();
  }, 1000);
}
start();
