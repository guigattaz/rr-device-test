// Before the page paints: scripts run (js), and motion is welcome unless the visitor asked for less (anim). Same as the official page's inline line.
document.documentElement.classList.add('js'); try { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('anim'); } catch (e) {}
