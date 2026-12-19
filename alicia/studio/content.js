// Studio Helper — оверлей на странице площадки (Stripchat). Рисует значок-колокольчик с лентой и колонку «Зрители».
// Данных здесь нет: ники берутся со страницы, всё остальное — ответ сервера модели.
(() => {
  if (window.top !== window || !(globalThis.chrome && chrome.runtime && chrome.runtime.id)) return;
  { const old = document.getElementById("studio-helper-host");          // осталась мёртвая копия (расширение перезагрузили) — забираем место
    if (old) { if (Date.now() - (+old.dataset.alive || 0) < 15000) return; old.remove(); } }
  // 20.12 владелец: значок и окна на всех площадках; расположение общее (хранилище расширения)
  const HOSTP = [[/stripchat\.com$|mywebcamroom\.com$/, "sc"], [/chaturbate\.com$/, "cb"], [/bongacams\.com$|bongamodels\.com$/, "bc"], [/cam4\.com$/, "c4"], [/manyvids\.com$/, "mv"], [/loyalfans\.com$/, "lf"]];
  const P = (HOSTP.find(x => x[0].test(location.hostname)) || [0, "sc"])[1];
  const SKIP = /^\/(terms|privacy|2257|parental-control|about|signup|login|couples|men|trans|girls|favorites|watch-history|report|become-a-model|tokens|app|user|settings|messages|tags|new|categories)(\/|$)/i;
  const room = () => { if (P !== "sc") return ""; const m = location.pathname.match(/^\/([A-Za-z0-9_\-]{3,40})\/?$/); return m && !SKIP.test(location.pathname) ? m[1] : ""; };

  const host = document.createElement("div"); host.id = "studio-helper-host"; host.dataset.alive = Date.now();
  host.style.cssText = "all:initial;position:fixed;z-index:2147483646;top:0;left:0;width:0;height:0";
  document.documentElement.appendChild(host);
  const R = host.attachShadow({ mode: "closed" });
  R.innerHTML = `<style>
  *{box-sizing:border-box;font-family:Arial,sans-serif}
  .bell{position:fixed;width:54px;height:54px;border-radius:12px;overflow:visible;box-shadow:0 4px 14px rgba(0,0,0,.45);cursor:grab;user-select:none}
  .bell:active{cursor:grabbing}
  .cnt{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#ffd400;color:#111;font:700 12px/22px Arial;text-align:center;display:none}
  .dot{position:absolute;bottom:-5px;right:-5px;width:11px;height:11px;border-radius:50%;background:#888;border:2px solid #fff}
  .dot.on{background:#3ddc84}
  .feed{position:fixed;width:340px;max-height:60vh;overflow:auto;background:#1d1f27;color:#e8e8ee;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.55);display:none;padding:6px 0;font-size:13px}
  .feed h4{margin:4px 12px 6px;font-size:13px;color:#ff7fb0}
  .it{padding:6px 12px;border-top:1px solid #2b2e38;line-height:1.35}
  .it.nw{background:#2a2333}
  .it .m{color:#8b8fa3;font-size:11px}
  .it b{color:#ffd76a}
  .col{position:fixed;min-width:200px;top:70px;right:0;width:270px;max-height:calc(100vh - 90px);display:flex;flex-direction:column;background:#20232dee;color:#eee;border-radius:12px 0 0 12px;box-shadow:-4px 4px 18px rgba(0,0,0,.45);font-size:14px}
  .col.min{width:auto;min-width:170px}
  .col.min .body{display:none}
  .col.min{height:auto!important;width:auto!important;min-width:0}.col.min .hd>span[style]{display:none}.col .body{flex:1;min-height:0}
  .hd{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #333847;cursor:pointer;user-select:none}
  .ttl{flex:1;font-weight:700;color:#ffd76a}
  .tg{font-size:16px;color:#aaa}
  .col .ttl{white-space:nowrap}
  .body{overflow:auto;padding:4px 0}
  .row{display:flex;align-items:center;gap:6px;padding:4px 10px;font:600 14px Arial}
  .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .o{color:#5ac8fa;font-size:12px;white-space:nowrap}
  .u{color:#4cd964;font-size:12px;white-space:nowrap}
  .rc{color:#7bd88f;font-size:11px}
  .pnew{position:relative;display:inline-block;margin-left:6px;padding:3px 1px 0;font:400 12px/1 Arial;color:#ff3b4f;vertical-align:middle}
  .pnew:before{content:"";position:absolute;left:-2px;right:-2px;top:-1px;height:5px;background:#fff;border-radius:5px 5px 2px 2px;clip-path:polygon(0 0,100% 0,100% 50%,86% 100%,72% 55%,58% 100%,44% 50%,30% 100%,16% 55%,4% 100%,0 55%)}
  .note{padding:8px 10px;color:#99a;font-size:12px;line-height:1.4}
  .code{padding:10px}
  .code input{width:100%;padding:8px;border-radius:8px;border:1px solid #444;background:#111;color:#fff;font-size:14px}
  .code button{margin-top:8px;width:100%;padding:8px;border-radius:8px;border:0;background:#ff3d8b;color:#fff;font-weight:700;cursor:pointer}
  .err{color:#ff6b6b;font-size:12px;margin-top:6px}
  .pl{color:#b39ddb;font-size:10px;font-weight:400}
  .bl{color:#ffd76a;font-size:11px;white-space:nowrap}
  /* studio-menu-v2 (20.12 hermes): меню по значку; окна «Экран» и «Уведомления» и колонка «Зрители» — каждое открепляется и ставится куда хочешь */
  .menu{position:fixed;width:240px;background:#1d1f27;color:#e8e8ee;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.55);display:none;overflow:hidden;font-size:14px}
  .menu h4{margin:0;padding:8px 12px;font-size:12px;color:#ff7fb0;background:#262935}
  .menu .mi{padding:10px 12px;border-top:1px solid #2b2e38;cursor:pointer;display:flex;justify-content:space-between}
  .menu .mi:hover{background:#2a2333}.menu .mi small{color:#8b8fa3}
  .menu .mi.on:after{content:"✓";color:#3ddc84;font-weight:700}
  .win{position:fixed;background:#14161d;color:#e8e8ee;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.65);display:none;flex-direction:column;overflow:hidden;font-size:14px;min-width:220px;min-height:110px;border:1px solid #2c2f3a}
  .win.on{display:flex}
  .gr{position:absolute;z-index:5;touch-action:none}
  .gr.r{top:0;right:-3px;width:9px;height:100%;cursor:ew-resize}.gr.l{top:0;left:-3px;width:9px;height:100%;cursor:ew-resize}
  .gr.b{left:0;bottom:-3px;height:9px;width:100%;cursor:ns-resize}
  .gr.rb{right:-3px;bottom:-3px;width:18px;height:18px;cursor:nwse-resize}.gr.lb{left:-3px;bottom:-3px;width:18px;height:18px;cursor:nesw-resize}
  .gr.rb:after{content:"";position:absolute;right:6px;bottom:6px;width:8px;height:8px;border-right:2px solid #777;border-bottom:2px solid #777}
  .win.mn .gr,.col.min .gr{display:none}
  .pin .gr{display:none}.pin .wh,.pin .hd{cursor:default!important}.wb.pnb{filter:grayscale(1);opacity:.6}.pin .wb.pnb{filter:none;opacity:1;background:#ff3d8b}
  .win.mn{height:auto!important;width:auto!important;min-width:0;min-height:0;resize:none}.win.mn .wh span{flex:none}.win.mn>:not(.wh){display:none!important}
  .wb{background:#333;color:#fff;border:0;border-radius:6px;padding:3px 9px;cursor:pointer;font:700 13px Arial}.wb:hover{background:#ff3d8b}
  .col .hd .wb{padding:2px 8px}
  .win .wh{display:flex;align-items:center;gap:8px;padding:7px 12px;background:#1d2029;border-bottom:1px solid #2c2f3a;font-weight:700;color:#ff7fb0;cursor:grab;user-select:none;touch-action:none}
  .win .wh:active{cursor:grabbing}.win .wh span{flex:1}.win .wh button{background:#333;color:#fff;border:0;border-radius:6px;padding:3px 9px;cursor:pointer}
  .scrn{left:30px;top:120px;width:480px;height:300px}
  .scrn .vid{flex:1;display:flex;align-items:center;justify-content:center;color:#887;text-align:center;line-height:1.7;background:linear-gradient(135deg,#2a1f3a,#0e0e14)}
  .nbar{left:30px;bottom:20px;width:640px;height:170px}
  .nbar .bl{flex:1;overflow-y:auto;overflow-x:hidden;background:#101218;padding:4px 0;white-space:normal;color:#e8e8ee;font-size:13px}
  .nbar .it{white-space:normal!important;overflow-wrap:anywhere;word-break:break-word;max-width:100%}
  .col.fl{border-radius:12px}.col .hd{touch-action:none}
  .tabs{display:flex;gap:4px;flex-wrap:wrap;padding:6px 10px}
  .tab{font-size:11px;padding:3px 8px;border-radius:12px;background:#2b2e38;color:#aab;cursor:pointer;user-select:none}
  .tab.on{background:#ff3d8b;color:#fff}
  .toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);background:#ff3d8b;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px Arial;box-shadow:0 6px 20px rgba(0,0,0,.5);max-width:420px}
  </style>
  <div class="bell" title="WorkAdult — уведомления, зрители, экран"><img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCABsAGwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDw+uv+EGj6J4i+KHhjSfESSvouoX0dnc+TMYmAk+RSGHTDFT9M1yFSW13LYXMV1AxSeB1mjYdQ6kMp/MCvzyLUZJs/uyvTlVpTpwlytppNbq63Xoe9/Fn9nmz8MftQaT8PdFS5j0fVprI25nlMkixScTHeeuCkpz249K7P9r/9l/wr8HPBWjeIPCSXiwNqBsr77TdtOBuRihGfu4ZCD9RX1DH4Qs/iB8TPhv8AF4mNdPtPDVxNLIcYV5FjaL8lluPpivD/AIdapc/tUfAX4t+HMedqx15tUsVY8pHNKJYwPYbJF/GvfnhqaU4Jayu4/JJ6H4jhuIcdVlhcTKq1Tw6hGtrvKcpQbl3skpa97nlfxI+AOgeDP2ffhzrFvZ31x8QPFc1uiRfaWMbCRS+Fi6A4Ma/Vs13Gs/BX4Kfs26DpMXxTbUvFfizUIfOfT9NkdUiHQlVV0wgOVDO2WIOB2HV/H/xNYWn7WPwU8KLIqaX4fktWKMflSSV9kefoIo/zrxz9vu0vYP2g7iW5Vxbz6Xatas3QoN6tj6Puz9ayqxp0VOcYpuLUfw1Z6eXYnHZtUwuFr15wjWjUrNxdpNc9oQT3SUbOy6G/43/Z4+HvxM+FOo/EH4NXV7H/AGUHa/0C+ZndVRdzgBiWVwvzAbmVh0Oah/Z/+B/wy8SfADW/iF47j1Vo9KvZ0mk065df3KLGRiNepy9dX/wT0je08OfFC/vMroiwQJIz/cLLHMz/AJIwz7EVrfswX3hrT/2LPGd14ssLjU/DEeoXTXtnakiSWLbB8qkMvPT+IVVKnTqONRxSvGWnS66nPmGPxuDhicvjXnJUqtFKSf7xxqJtw5tLtbJvvqc74E+EX7N3xp1iXw34U1PxRpuvPA8sBumkAbaMkgSKVbHUrwSM4rjv2e/2bdG8WfHXxp4C8ZefdpoFvLiSxuGg3yLMiB8jnBV849/avoP4d23w10L4c6n8Tfgn4DTWtetIpbd7K6vJUurfjMilXZ+cYbavLrwDzXlf7Bnia+8Z/tCeN9f1SRZdR1PS5bud1Xapd7mI8DsBwAPQCn7Kn7SlGSV2+mzRl/aOOWCzGth6tVQpxSXtJL2kal9dtUrd9+nU82+Bf7L958YviFrCSGbTfBGj6hPBd6gT8zhJGAgjY8FyoG5uijk8kCuQ+PUHw40vxc+k/Di3u5dOsi0dxql1etOt1J0IiB4CLz838R6cAE/d8HjH4e/GKz8dfBXwjfPosltZyIt3Yny45JGdvOMZBy4WQjzM/f3t1GTX5s+LPC2peCPEupaDrFsbTU9Ona3ni7Bh3HqpGCD3BBrkxNKFGmlBJ33fn2Xb9T6bh7McTm+YVamLlKm4Rjy0npeMl8cv5m+20fWxk0UUV5Z+khQDg5r7Kf8AYBXqvi2D8bF//jlVpv2BZV+74stPxspP/i62+r4n/n0/vj/mfD/67cP/APQUv/AZ/wDyJzXhj9skeHP2cn+HS6NePrK6bPpsOqrMnlIjlgpK/eyqNj6gVw37MPx9j/Z+8XapqVzptxqun39kLWS1tpFRg6uGR8txwN4/4FXqcn7BN7/D4ssPxs5f/iqrS/sFatn5PFmmj62k3+NdN8dzRl7N3jt8P+Z8+s04N9jiMOqy5a75p6VNW3f+XTXVW2PC/jJ8Tpvir8VNa8YJHNYfbJo3tomcGSBI0VYxuHGRtzkd695tf2t/AvxN8LadpXxm8CS+Ib/TxiLVdNKh3OAC2N6MhbA3BWKk84HSqMv7BPiA/wCr8W6SPrazVWb9gfxVj5PFmjsf+uE3+FTF4yEpS9m/e3vytP8AE6K+acI4ujRovFKPslaDj7SMoq1tJKN9t+5F8U/2sNIufhzL8Pvhf4WPg3wxcBkuppGUTzI331AUnG7ozMzMRxxXMeDP2g7Dwv8As3eKvhlLo93Pe6zLNImoRyoIYt4jwCp+Y48vt610zfsEeMlBI8VaI3/bKYf+y0w/sEeNwOPE2hHjusw/9kpueMcubke1vs7feXSxfB9OgqEcVGymp3ftG3NaqTbjdv10OH/Zy+P998A/Gk2pLBLqOi30Rhv9OjkCGTGTG6k8B1J6nqGYdxXbfDn9pfwl8Mvjj4o8b6R4U1KLSNbszGNKWeENbzNKskhU/d2EqSB1BY9sU5f2CvHGcf8ACQ6A3/Aph/7Tp/8Awwd44xxrWgH0/fTD/wBp1EZ4ymko03o7r4f8zbFY3hHG1KtWrio3qxUZWc1zJO6vpuuj3tpex4x4c+JGo+DfidH400QtbXkOoy30cbngo8jFonx1DKxU/Wu+/aZ+N3hb47avpuu6X4bv9B12GP7PdyzzRPHcxDlM7edynIB7qcHoK6tf2DvHP/QU0Bvf7RMP/adOP7BvjvnF/wCHz7/a5f8A43WSli1B0/Yys/T/ADOyWa8LzxVPGvGQVSCcU7yWj6PTVeuz13Pmaivpc/sG/EFsiOfQnI9LuX/43Vc/sKfEMHibQSPX7e//AMbrH2eJ/wCfEvw/zPV/1oyH/oOp/e/8j78kjwOeTUDptGBwK/Nb/hvT4vFfm1TSWB9dIiqN/wBvX4tr/wAxDR2+ukR/41+nf2LivL7/APgH8Z86P0oZOOuDUZj6epr81X/b9+Lin/j60NvrpCf/ABVLaft9fGXUb6Gzs10a9vJ2CRW8Gi+ZJI3oqq2SfoKbybFRV3b7xKabP0nK4I55pwGB/SvgrUf2qPjd4UEX/CZ634A8ESyruWz1m1Z77HvbW7SSJ9HC1ir/AMFC9ctZNlx420icf89LLwNOy/8AkS7jJ/KvMnhZRfxJ+mv6GiZ+iIXI46ewp6xD07V+d6f8FH71ThvEKPj+IeCAB+X9o1Ov/BSO7Xp4ggPpu8EMP5ajWaw8+/5/5D5z9DFhIBOTinKoHGRn3r8/7H/gpVFCjSX2qvfEfdt7Hwh5DP7eZJqDBf8Avk1e0v8A4KPyeLSttps2neF9WkmWG3g8S6XJcWs+5gqk3FtKDDyed0bKOu6q9jIhzPsn4u/Em1+EHwy8ReMr2zm1C20e2M7WtuwV5SWVVUE8KNzDJ7DJwelfPf7P3/BRDwz8ZvHdt4T1jw9L4Rv79/LsJ5L1bi3nl7RM21Cjt0XggnjIJFeKeO/2mvi98UdS1j4Q+JvhTpusXF5MbC90rT4buCfcrgh0mDssYDKGEpBXAzyK8N0eH4V+C/2qotENnPq/w/XVLewe/n1F1mtJflWSaG4j2Aok+cOVyUTIwcGuqphZUI3nu9VZ3Fe57l/wUl/4WlYfFKyutCuvFUPgtdHin3aXNOtpDKjN5zP5RwpGUJL+oxxX1p+yP4yufGn7O/grVNV8UR+KdYez2316JFMiShj+5kxg+Yi7VJPJxnnOT4b8af2h/Hl78OPi9od34TvND8Gab4dksbfxBdy5utQuHljgjZJVkaJ1kDM52liVB5ycD85/C1v4xmsZj4cTVGshMRJ9gLhPM2r128Z27fwxUuLsrkPyPaZfh7b2S/8AEw8c+DLFx1jGrm6cfhbxyD9arnw54Qh3faPiVpWR2s9Jv5z+sSD9a8qe4LnP3R6DpUTzmvVeY4mW0rfJf8EpJHqUdr8ObCUzX3jDVdVgjBJtNL0JoJZj2USzSbUB/vFWx/dNQ6t8fr/S9Nn0rwJptv4A0yZTHNNp8jSaldL3E1637wg/3Y9i/wCzXlbz5NVpXJrnqV6tb+JK/wDXYdkhlzK00jyO7O7nLMxyzH1J7mqkgBqeRT6HmoHB6YrNCIT3pM49aVs9qaxO2kA5WJNSFWbIBwexqvk7hjNXApC/Mdv86Yj681bVbTxN4R8KWHhibRPFNg+g2j39rrPxDvbe7juvLxcRSQSXkSqiuPlVQRgiuP8AFnhnwpbfCTxlJrmgeAPDOtW0Ft/YH/CPa0bzUJrkToskciLczb0MRkJZwACBzXzgxgxtZS31qN/JYYQlPw4qlJKHJyr16/n+gtjpdd8dQat4H0rw8nhTw5YTaewzrlhZvFfXSjOFmbfsbryQgJwMmtn4a/tEfEL4SaDPo3hXXxpenTXLXTw/ZYZcysqqWy6k9EXj2rzmWJozyMj1FNxWdk1YVzqzJxnrULtxX1d+0x+y94v8Q/E/VfEHgL4b+KV0fU2+1T2lzZQR/Z7hid6xKkrZjP3h0xuI6AV5loP7HXxl17UFtR4B1TTgfvXOphLeCMerMx/kCfasOeNtzVJnirNg0q5YYAz+FfR0f7DfjCDUNmp3rxWiH55dO0PULpz7IphjVj6EsB719HeDPBvws8F+GbLR5P2e/EniGa3QiXU9Z0pJrm4cnlmPQeyjhRgCtUpyXuRv9y/MltLc/N9slsBcH1xUUisoGRnPtX6bvB8J1O7/AIZhv/8AwSLULD4RE4b9mS+z/wBgZa0VOs9ofiv8yeeHV/gfmTIjhf8AV8H/AGahdDgcH8q/TrHweGSf2Yr/AP8ABMKpnSvgg5Jf9mXVlJ5405x/7NVKlXf2PxX+Ye0g+v4H5pwRso3lST0HFS4Pfv61+lSaR8COC37NesLg5x/Zsh5/7+Vfvovgnf8Ah7VNIg+AOr6J/aNtJbNfWvhyNp7bepUSRsSSGXO4YxyKfsq6+x+K/wAxqUH1/A/MVkIHTNV2PPNerfEj9lz4i+ANQAi8P6j4h0ack2Ws6RZTTQ3K9iVC74n/AL0bgEHI5HJTwB+yf8S/HrPcSeH7rw1osP8Ar9Y1+3ltoI8dlXYZJW9EjRifasuZFuLPKBMgOx3VQem4gVpaZ4S13W7c3GmaJqWo2wYp51nZSzJuHUbkUjPI4r9Nf2fLv4R/ATwTb+H08IeI/EerGRprzXL7wlvkuJTjmMNlkjAA2r1A5PJNe12X7UfhGygEVp4e8YWkAJxFb+GZ0QfQLgVTp1l9hmacT4w/4ar+Kp/5m+4/8BoP/jdA/aq+KuePF9x6f8e0H/xuvJ66L4deCrr4jeO9C8M2eRNql2lsXA+4hOXf/gKBm/CvzpVKsmkpP7z+1KuTZNRpyq1MLTUYptvkjolq+h9Z+HdF/aB8S/Bj/hYVv8QkSN7GXUIdIaxj+0SxJuwQ2zGWVdwGO49a8S8O/tKfFnxHr+l6XF42nie/uorVJXtoSqGRwoYgJnA3Zr7A1Hx7d+Fv2tPCPg3T9Mvk8H2ehf2K5S1ka3WWVRJH8wXbwIoUznjca+Q/Hfw1Pwn/AGqbXQEjKWC6/Z3Vj6G2lnR0A/3clP8AgFepiIOCThJ6Oz1e5+d5HLC4uVWGLwtK84e1p2pw0g21yvTVr3X31Pp2++E/xr0y5W3u/jxodpcsNywz2aRuwJwCARnGRXkPxu1/9oP4DXdr/bni9r3TLxilvqlhFE0LuBkowaMFGxzg9QDgnBqt/wAFFY0b45aWzIrMNCg5Kgn/AF09djpl3N41/wCCdWrPrMjXc2jzstnNMSzoIrpBGMn0V2Qe3FXUUZTqUoXTim73fQ48FQ9jhcDmOJp0qkK8oxlH2MIuPPdJppa2a1TRznjnxX8avAvwe8L/ABBuPiWLqx19olisorJFli8yN5BuYpg4CEcetO+CXiv41/G3SPFN/p/xM/stNAiSWVLqySQyhlkbC7U4x5Z6+orW/aF/5Mg+EOP+etn/AOk01O/YE48E/GE/9OcH/oq5qYx/2mNO7s1fd9rnRUWHjkWIxyw9L2kKjin7OG3tFHbltszG+FvjD42fFL4beLfGNn8S/sFp4diklmtZ7JHkmCwedhWCYGRxz3ryoftafFtsf8Vrec/9MIf/AIivav2Qv+TVPjT/ANelx/6QV8cL90fSuStKcKdOSk7ta6vufUZXgcDicdjqFXDU3GlOKj+7honFN9Nde59zfDXTfjJ8SPCmi65bfHTR9Pn1WFZE06e3ia4QkkBCAAS3HTFdDrXw9+Nmgmf7d8fdDtrmKMyGGe1jjkIwSODzzivjj9nqKM/Hj4fN5abv7dtDu2jP+sHevRv29okb9o3Ui0aMf7NsuSoJ+61dMa0fYOo07ppfE+254OIyaX9sxwEJU1GUJT/gUna0klHbXfc5f/hrf4ukf8jtef8AfmH/AOIo/wCGtfi5/wBDref9+Yf/AIivIqK8z29X+d/ez9D/ALCyn/oEp/8AgEf8gr6M/Yq8R+CPAHjPWvF3jHXrLS5rCzMGnW1wx82V5MmR0AHOFXYPdzXznSgkdDSpVHSmppXsdOZYGOZ4Spg5ycVNWbW9uq1vvs/Jn0de/t9/Fea7uJLW60i3t3kZooX04MUQklVJ3c4GATXa/tAfFDwD8VLz4S+O7HxBp0PiGxvLNNX04uwlggLpIxYY6ROr59nzXx3S5PrXR9bquLjN3T7niPhfLoVqeIwsPZShde6kuZSVmpaa+XZn3T8eLP4FfHjxnbeItQ+MVtpMkFkll9ntAjqyq7tuyy5z85H4V5v8evjf4I0r4Qab8I/hfPcahoUMiyX+qzqVE+H8zaCQC5aTDM2AAFAHt8vbj6mkqqmMlPmaik5bvW/5nPguF6WF9hGrXnUhRd4Rly8qa2ekU210uz7G+H/jX4c/HT9nHRvhj4x8Ux+DNc0KRDaXt0VWOTZvCOpbCsNjlWQsDnkdq1NO8QfDT9lH4ReMtL0Hx1a+O/FfiKExItgUKKfLZEJ2MwRV3sxJbJ6CviWihYxpJ8q5krX8vyJqcLU6k50/bzVCc+d0/ds5X5t7cyV1e1z6z/ZD8e+BdA+D3xB8KeLfFdp4bbXHa2jadsSeU9sIjIowQcEnr3FZn/Chf2fwP+S7jgf88Yv/AImvmAEjocUbj6moWJXJGEoJ29f8zqnkE1iq2Kw+LnTdVpyS5GrpJfai3sjtPgtrNh4b+MPg3VNRuo7TTbLWLeee5lOEjjV8lj7Yrt/2xPGuh/ED44X2seHdTt9X0ySwtYlurZiULKrBhkjqMivE6Cc9axVVqm6XRu57EsupzzCOYtvmjBwt0s2nfvfQKKKKxPWP/9k=" width="54" height="54" draggable="false" style="display:block;border-radius:12px;pointer-events:none"><span class="cnt"></span><span class="dot"></span></div>
  <div class="feed"><h4>Уведомления</h4><div class="list"><div class="note">Загрузка…</div></div></div>
  <div class="menu"><h4>ЧТО ОТКРЫТЬ <small style="color:#8b8fa3;font-weight:400">· окна можно двигать</small></h4>
    <div class="mi" data-a="feed">📢 Уведомления и диалоги</div>
    <div class="mi" data-a="viewers">👥 Зрители</div>
    <div class="mi" data-a="screen">🎥 Экран эфира</div>
    <div class="mi" data-a="all">🧩 Всё сразу</div></div>
  <div class="win scrn"><div class="wh"><span>🎥 Экран эфира</span><button class="wb pnb" title="Закрепить: окно на этом месте и открыто на всех вкладках и площадках">📌</button><button class="wb mnb" title="Свернуть">—</button><button class="wb xb" title="Закрыть">✕</button></div><div class="vid">Здесь будет экран эфира<br><small>(пока заглушка)</small></div></div>
  <div class="win nbar"><div class="wh"><span>📢 Уведомления и диалоги</span><button class="wb pnb" title="Закрепить: окно на этом месте и открыто на всех вкладках и площадках">📌</button><button class="wb mnb" title="Свернуть">—</button><button class="wb xb" title="Закрыть">✕</button></div><div class="bl"></div></div>
  <div class="col"><div class="hd"><span class="ttl">👥 Зрители</span><span style="flex:1"></span><button class="wb pnb" title="Закрепить: окно на этом месте и открыто на всех вкладках и площадках">📌</button><button class="wb mnb" title="Свернуть">—</button><button class="wb xb" title="Закрыть">✕</button></div><div class="body"></div></div>`;

  const $ = s => R.querySelector(s);
  const bell = $(".bell"), feed = $(".feed"), col = $(".col"), body = $(".body"), scrn = $(".scrn"), nbar = $(".nbar"), menu = $(".menu");
  let POS = {};
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const usd = v => (Math.round(v * 100) / 100).toString();
  const send = m => new Promise(res => { try { chrome.runtime.sendMessage({ ...m, studio: 1 }, r => res(r || { err: chrome.runtime.lastError?.message || "нет ответа" })); } catch (e) { res({ err: "ext" }); } });

  // --- значок: позиция и перетаскивание ---
  let pos = { x: 24, y: window.innerHeight - 110 };
  chrome.storage.local.get(["bellPos", "colMin", "seenFeed", "winPos"], s => {
    if (s.winPos) { POS = s.winPos; applyPos(); }
    if (s.bellPos) pos = s.bellPos; place();
    if (s.colMin) col.classList.add("min");
    seen = s.seenFeed || "";
  });
  // 20.12 владелец: колокольчик закреплён слева от окна «Уведомления и диалоги» (пока оно открыто — ездит вместе с ним)
  const docked = () => nbar.classList.contains("on");
  function dock() {
    let r = nbar.getBoundingClientRect();
    if (r.left < 66) { nbar.style.left = "66px"; nbar.style.right = "auto"; r = nbar.getBoundingClientRect(); }
    pos = { x: Math.round(r.left - 62), y: Math.round(r.top) };
  }
  function place() {
    if (docked()) dock();
    pos.x = Math.max(4, Math.min(window.innerWidth - 60, pos.x)); pos.y = Math.max(4, Math.min(window.innerHeight - 60, pos.y));
    bell.style.left = pos.x + "px"; bell.style.top = pos.y + "px";
    const fx = pos.x + 340 > window.innerWidth ? window.innerWidth - 350 : pos.x;
    feed.style.left = Math.max(4, fx) + "px";
    if (pos.y > window.innerHeight / 2) { feed.style.top = ""; feed.style.bottom = (window.innerHeight - pos.y + 8) + "px"; }
    else { feed.style.bottom = ""; feed.style.top = (pos.y + 62) + "px"; }
  }
  window.addEventListener("resize", place); place();
  let drag = null, moved = false;
  bell.addEventListener("pointerdown", e => { drag = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }; moved = false; bell.setPointerCapture(e.pointerId); });
  bell.addEventListener("pointermove", e => { if (!drag) return; const nx = e.clientX - drag.dx, ny = e.clientY - drag.dy; if (Math.abs(nx - pos.x) + Math.abs(ny - pos.y) > 3) moved = true; pos = { x: nx, y: ny };
    if (docked()) { nbar.style.left = (nx + 62) + "px"; nbar.style.top = ny + "px"; nbar.style.right = "auto"; nbar.style.bottom = "auto"; nbar.classList.add("fl"); }
    place(); });
  bell.addEventListener("pointerup", () => { if (!drag) return; drag = null; if (moved) { if (docked()) savePos("bar"); else chrome.storage.local.set({ bellPos: pos }); } else toggleMenu(); });

  // --- лента ---
  let items = [], seen = "", open = false;
  const PI = { sc: "Стрип", cb: "Чатур", bc: "Бонга", mv: "MV", c4: "Cam4", lf: "LF", fs: "Fansly" };
  function toggleFeed() { open = !open; feed.style.display = open ? "block" : "none"; if (open) { drawFeed(); markSeen(); } }
  function markSeen() { if (items.length) { seen = key(items[items.length - 1]); chrome.storage.local.set({ seenFeed: seen }); } drawCnt(); }
  const key = x => x.t + "|" + x.k;
  function drawCnt() { const n = items.filter(x => key(x) > seen).length; const c = $(".cnt"); c.textContent = n > 99 ? "99+" : n; c.style.display = n && !open && !nbar.classList.contains("on") ? "block" : "none"; }
  function drawFeed() {
    const L = feed.querySelector(".list");
    if (!items.length) { L.innerHTML = '<div class="note">Пока пусто</div>'; return; }
    L.innerHTML = items.slice().reverse().map(x => `<div class="it${key(x) > seen ? " nw" : ""}"><div class="m">${esc((x.t || "").slice(11, 16))} · ${esc(PI[x.p] || x.p)}${x.who ? " · " + esc(x.who) : ""}</div>${x.tk ? `<b>+${esc(x.tk)} tk</b> ` : ""}${esc(x.text)}</div>`).join("");
  }

  // --- наблюдения со страницы (отдаём серверу, в ответ на них ничего не спрашиваем) ---
  const NICKS = new Map();   // ник → когда видели в чате
  function scan() {
    const els = document.querySelectorAll(".message-username .user-levels-username-text, .message-username:not(:has(.user-levels-username-text))");
    const now = Date.now();
    els.forEach(e => { const n = (e.textContent || "").trim(); if (n && n.length <= 40 && !/\s/.test(n)) NICKS.set(n, now); });
    for (const [n, t] of NICKS) if (now - t > 30 * 60 * 1000) NICKS.delete(n);
  }
  // --- перетаскивание окон (шапка), позиции и размеры запоминаются; меню по значку ---
  const WINS = { col: col, scr: scrn, bar: nbar };
  function applyPos() {
    for (const k in WINS) {
      const p = POS[k], el = WINS[k]; if (!p) continue;
      el.style.left = Math.max(0, Math.min(window.innerWidth - 60, p.x)) + "px"; el.style.top = Math.max(0, Math.min(window.innerHeight - 40, p.y)) + "px";
      el.style.right = "auto"; el.style.bottom = "auto"; el.classList.add("fl");
      if (p.w) { el.style.width = p.w + "px"; if (p.h) { el.style.height = p.h + "px"; if (el === col) el.style.maxHeight = "none"; } }
    }
  }
  function savePos(k) { const el = WINS[k], r = el.getBoundingClientRect(), mnd = el.classList.contains("mn") || el.classList.contains("min"), o = POS[k] || {};
    POS[k] = { x: Math.round(r.left), y: Math.round(r.top), w: mnd ? o.w : el.offsetWidth, h: mnd ? o.h : el.offsetHeight }; chrome.storage.local.set({ winPos: POS }); }
  function makeDrag(k, h, onClick) {
    const el = WINS[k];
    h.addEventListener("pointerdown", e => {
      if (e.target.closest("button") || el.classList.contains("pin")) return;
      const r = el.getBoundingClientRect(), d = { dx: e.clientX - r.left, dy: e.clientY - r.top, m: false };
      try { h.setPointerCapture(e.pointerId); } catch (x) { }
      const mv = ev => {
        const x = ev.clientX - d.dx, y = ev.clientY - d.dy;
        if (!d.m && Math.abs(x - r.left) + Math.abs(y - r.top) > 4) d.m = true; if (!d.m) return;
        el.style.left = Math.max(0, Math.min(window.innerWidth - 60, x)) + "px"; el.style.top = Math.max(0, Math.min(window.innerHeight - 40, y)) + "px";
        el.style.right = "auto"; el.style.bottom = "auto"; el.classList.add("fl");
        if (k === "bar") place();
      };
      const up = () => { h.removeEventListener("pointermove", mv); h.removeEventListener("pointerup", up); if (d.m) savePos(k); else if (onClick) onClick(); };
      h.addEventListener("pointermove", mv); h.addEventListener("pointerup", up);
    });
  }
  makeDrag("col", col.querySelector(".hd"));
  makeDrag("scr", scrn.querySelector(".wh")); makeDrag("bar", nbar.querySelector(".wh"));
  // 20.12 владелец: все панели растягиваются и сужаются — за правый/левый/нижний край и нижние углы
  function makeResize(k) {
    const el = WINS[k];
    for (const d of ["r", "l", "b", "rb", "lb"]) {
      const g = document.createElement("div"); g.className = "gr " + d; el.appendChild(g);
      g.addEventListener("pointerdown", e => {
        e.preventDefault(); e.stopPropagation();
        const r = el.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, minW = k === "col" ? 200 : 220, minH = 110;
        el.style.left = r.left + "px"; el.style.top = r.top + "px"; el.style.right = "auto"; el.style.bottom = "auto"; el.classList.add("fl");
        if (k === "col") el.style.maxHeight = "none";
        try { g.setPointerCapture(e.pointerId); } catch (x) { }
        const mv = ev => {
          const dx = ev.clientX - x0, dy = ev.clientY - y0;
          if (d.includes("r")) el.style.width = Math.max(minW, Math.min(window.innerWidth - r.left, r.width + dx)) + "px";
          if (d.includes("l")) { const w = Math.max(minW, r.width - dx); el.style.width = w + "px"; el.style.left = Math.max(0, r.right - w) + "px"; }
          if (d.includes("b")) el.style.height = Math.max(minH, Math.min(window.innerHeight - r.top, r.height + dy)) + "px";
          if (k === "bar") place();
        };
        const up = () => { g.removeEventListener("pointermove", mv); g.removeEventListener("pointerup", up); savePos(k); };
        g.addEventListener("pointermove", mv); g.addEventListener("pointerup", up);
      });
    }
  }
  makeResize("col"); makeResize("scr"); makeResize("bar");
  // 20.12 владелец: у всех окон «свернуть» (—) и «закрыть» (✕); свёрнутое = одна полоска-шапка, состояние запоминается
  const MN = {};
  function setMin(k, v) {
    const el = WINS[k]; MN[k] = v;
    if (k === "col") el.classList.toggle("min", v); else el.classList.toggle("mn", v);
    const b = el.querySelector(".mnb"); if (b) { b.textContent = v ? "▢" : "—"; b.title = v ? "Развернуть" : "Свернуть"; }
    chrome.storage.local.set({ winMin: MN });
  }
  for (const k of ["col", "scr", "bar"]) {
    WINS[k].querySelector(".mnb").addEventListener("click", e => { e.stopPropagation(); setMin(k, !MN[k]); });
    WINS[k].querySelector(".xb").addEventListener("click", e => { e.stopPropagation(); setOn(k, false); if (PIN[k]) { PIN[k] = false; chrome.storage.local.set({ winPin: PIN }); applyPin(); } });
  }
  chrome.storage.local.get(["winMin"]).then(x => { const m = x.winMin || {}; for (const k in m) if (m[k] && WINS[k]) setMin(k, true); });
  // 20.12 владелец: 📌 закрепить — окно стоит на месте (не двигается/не тянется) и само открыто на любой вкладке и площадке
  let PIN = {};
  function applyPin() {
    for (const k of ["col", "scr", "bar"]) {
      const v = !!PIN[k]; WINS[k].classList.toggle("pin", v);
      const b = WINS[k].querySelector(".pnb"); b.title = v ? "Открепить" : "Закрепить: окно на этом месте и открыто на всех вкладках и площадках";
      if (v && !isOn(k)) setOn(k, true);
    }
  }
  for (const k of ["col", "scr", "bar"]) WINS[k].querySelector(".pnb").addEventListener("click", e => {
    e.stopPropagation(); PIN[k] = !PIN[k]; if (PIN[k]) savePos(k); chrome.storage.local.set({ winPin: PIN }); applyPin();
  });
  chrome.storage.local.get(["winPin"]).then(x => { PIN = x.winPin || {}; applyPin(); });
  // другие вкладки поменяли место/размер/закрепление — у нас то же сразу
  chrome.storage.onChanged.addListener((ch, area) => {
    if (area !== "local") return;
    if (ch.winPos) { POS = ch.winPos.newValue || {}; applyPos(); place(); }
    if (ch.winPin) { PIN = ch.winPin.newValue || {}; applyPin(); }
    if (ch.winMin) { const m = ch.winMin.newValue || {}; for (const k of ["col", "scr", "bar"]) if (!!m[k] !== !!MN[k]) { MN[k] = !!m[k]; if (k === "col") col.classList.toggle("min", MN[k]); else WINS[k].classList.toggle("mn", MN[k]); const b = WINS[k].querySelector(".mnb"); b.textContent = MN[k] ? "▢" : "—"; } }
    if (ch.bellPos && !docked()) { pos = ch.bellPos.newValue || pos; place(); }
  });
  try { const ro = k => new ResizeObserver(() => { if (WINS[k].classList.contains("on") && WINS[k].style.left) savePos(k); if (k === "bar") place(); }).observe(WINS[k]); ro("scr"); ro("bar"); } catch (e) { }
  const isOn = k => k === "col" ? col.style.display !== "none" : WINS[k].classList.contains("on");
  function setOn(k, v) {
    if (k === "col") { col.style.display = v ? "" : "none"; return; }
    WINS[k].classList.toggle("on", v); if (v && k === "bar") { markSeen(); drawNbar(); }
    if (k === "bar") { if (!v) chrome.storage.local.get(["bellPos"]).then(x => { if (x.bellPos) pos = x.bellPos; place(); }); else place(); }
  }
  function drawNbar() {
    if (!nbar.classList.contains("on")) return;
    const L = nbar.querySelector(".bl"), atEnd = L.scrollHeight - L.scrollTop - L.clientHeight < 40;
    L.innerHTML = items.length ? items.map(x => `<div class="it"><div class="m">${esc((x.t || "").slice(11, 16))} · ${esc(PI[x.p] || x.p)}${x.who ? " · " + esc(x.who) : ""}</div>${x.tk ? `<b>+${esc(x.tk)} tk</b> ` : ""}${esc(x.text)}</div>`).join("") : '<div class="note">Пока пусто</div>';
    if (atEnd) L.scrollTop = L.scrollHeight;
  }
  let menuOpen = false;
  function toggleMenu() {
    menuOpen = !menuOpen; if (open) toggleFeed();
    if (menuOpen) {
      menu.style.left = feed.style.left; menu.style.top = feed.style.top; menu.style.bottom = feed.style.bottom;
      menu.querySelector('[data-a="feed"]').classList.toggle("on", isOn("bar")); menu.querySelector('[data-a="viewers"]').classList.toggle("on", isOn("col")); menu.querySelector('[data-a="screen"]').classList.toggle("on", isOn("scr"));
    }
    menu.style.display = menuOpen ? "block" : "none";
  }
  menu.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if (!a) return; menuOpen = false; menu.style.display = "none"; const k = a.dataset.a;
    if (k === "feed") setOn("bar", !isOn("bar")); else if (k === "viewers") setOn("col", !isOn("col")); else if (k === "screen") setOn("scr", !isOn("scr"));
    else { setOn("scr", true); setOn("col", true); setOn("bar", true); }
    drawCnt();
  });
  const TABS = ["sc", "cb", "bc", "c4", "mv"];
  function tabsHtml() {
    const cnt = {}; rows.forEach(x => { cnt[x.p] = (cnt[x.p] || 0) + 1; });
    const ord = TABS.concat(Object.keys(cnt).filter(k => !TABS.includes(k)));
    return `<div class="tabs"><span class="tab${flt === "all" ? " on" : ""}" data-p="all">Все ${rows.length}</span>` +
      ord.map(k => `<span class="tab${flt === k ? " on" : ""}" data-p="${esc(k)}">${esc(PI[k] || k)} ${cnt[k] || 0}</span>`).join("") + `</div>`;
  }
  function bindTabs(el) { el.querySelectorAll(".tab").forEach(t => { t.onclick = e => { e.stopPropagation(); flt = t.dataset.p; drawCol(); }; }); }

  // --- «Зрители»: сервер сам присылает, кого он видит у неё в комнате (готово к показу) ---
  let rows = [], online = false, lastErr = "", flt = "all";
  function drawCol() {
    if (!online) {
      $(".ttl").textContent = "👥 Зрители";
      body.innerHTML = `<div class="code"><div class="note" style="padding:0 0 8px">Введи код приглашения от менеджера — один раз.</div><input placeholder="например alicia-xxxxxx-xxxxxx"><button>Подключить</button><div class="err">${esc(lastErr)}</div></div>`;
      const inp = body.querySelector("input"), b = body.querySelector("button");
      b.onclick = async () => { b.disabled = true; const x = await send({ op: "hello", code: inp.value }); b.disabled = false; if (x.ok) { lastErr = ""; online = true; tick(true); } else { lastErr = x.err || "не вышло"; drawCol(); } };
      return;
    }
    const L = rows.filter(x => flt === "all" || x.p === flt).sort((a, b) => (b.p === P) - (a.p === P));
    $(".ttl").textContent = `👥 Зрители · ${L.length}`;
    body.innerHTML = tabsHtml() + (L.length ? L.map(x => `<div class="row"><span class="nm" title="${esc(x.who)}">${x.p !== P ? `<span class="pl">${esc(PI[x.p] || x.p)}</span> ` : ""}${esc(x.who)}${x.rc ? ` <span class="rc" title="бот уже позвал сам в ${esc(x.rc)}">🤖✓</span>` : ""}${x.k ? " 🐋" : ""}${x.nw ? '<span class="pnew" title="из наших баз платящих — у тебя раньше не был">new</span>' : ""}</span>${x.b ? `<span class="bl" title="токенов у него сейчас">${esc(x.b)} tk</span>` : ""}${x.o ? `<span class="o" title="сколько он дал другим моделям">другим $${usd(x.o)}</span>` : ""}${x.u ? `<span class="u" title="сколько он дал тебе">тебе $${usd(x.u)}</span>` : ""}</div>`).join("")
      : '<div class="note">Сейчас в комнате нет зрителей с токенами.</div>') + (lastErr ? `<div class="note">${esc(lastErr)}</div>` : "");
    bindTabs(body);
  }
  function toast(t) {
    const d = document.createElement("div"); d.className = "toast"; d.textContent = t; R.appendChild(d);
    setTimeout(() => d.remove(), 9000);
  }

  // --- канал с сервером: раз в 6 с (сервер пускает не чаще 1 раза в 5 с) ---
  const CMD = {                                   // белый список команд «рукам»; всё прочее игнорируется
    toast: c => { toast(c.text); return "показано"; },
    open_feed: () => { if (!open) toggleFeed(); return "открыто"; },
    rescan: () => { NICKS.clear(); scan(); return "ников " + NICKS.size; }
  };
  let RES = [], busy = false;
  async function tick(force) {
    if (!(chrome.runtime && chrome.runtime.id)) { host.remove(); return; }   // расширение перезагрузили — эта копия умерла, уступаем
    host.dataset.alive = Date.now();
    if (busy) return; busy = true;
    try {
      const s = await send({ op: "state" }); online = !!s.ok; $(".dot").classList.toggle("on", online);
      if (!online) { drawCol(); return; }
      if (document.hidden && !force) return;
      scan();
      const r = room();
      const obs = r ? { p: P, room: r, url: location.pathname, nicks: [...NICKS.entries()].sort((a, b) => b[1] - a[1]).slice(0, 300).map(x => x[0]) } : {};
      const res = RES.splice(0, 20);
      const v = await send({ op: "sync", obs, res });
      if (v.err === "nocode") online = false;
      else if (v.show) {
        lastErr = "";
        rows = Array.isArray(v.show.viewers) ? v.show.viewers : [];
        if (Array.isArray(v.show.feed)) { items = v.show.feed; if (nbar.classList.contains("on")) markSeen(); drawCnt(); if (open) drawFeed(); drawNbar(); }
        for (const c of (v.cmds || [])) { const f = CMD[c.op]; let out = "", ok = false; try { if (f) { out = f(c); ok = true; } else out = "нет такой"; } catch (e) { out = String(e); } RES.push({ id: c.id, ok, out }); }
      } else { if (v.err !== "часто") lastErr = v.err || ""; else setTimeout(() => tick(true), ((+v.wait || 5) * 1000) + 400); RES.unshift(...res); }
      drawCol();
    } finally { busy = false; }
  }
  tick(true); setInterval(tick, 6000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(true); });   // открыла вкладку — сразу свежие данные
})();
