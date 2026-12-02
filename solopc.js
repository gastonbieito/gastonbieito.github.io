// Los minijuegos son solo para la compu, también si alguien entra por el enlace directo desde el celu.
if (matchMedia('(pointer:coarse)').matches && !matchMedia('(pointer:fine)').matches) {
  document.body.innerHTML = '<div style="position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:24px;text-align:center;background:#eef1ff;color:#24204a;font:700 20px/1.4 Nunito,Arial,sans-serif"><div><div style="font-size:64px">💻</div><h2 style="margin:8px 0">Este juego es solo para la compu</h2><p>Se juega con teclado y mouse.</p><a href="/#/" style="display:inline-block;padding:12px 26px;border-radius:999px;background:#7b5cff;color:#fff;text-decoration:none">Volver al inicio</a></div></div>';
}
