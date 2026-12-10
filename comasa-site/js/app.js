const $ = (s, r = document) => r.querySelector(s);
const wa = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stars = n => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));

/* --- Avaliações: troque estas 2 funções por chamadas ao seu banco depois --- */
const getAvaliacoes = () => { try { return JSON.parse(localStorage.getItem("comasa_aval") || "[]"); } catch { return []; } };
const saveAvaliacao = a => { const l = getAvaliacoes(); l.unshift(a); localStorage.setItem("comasa_aval", JSON.stringify(l)); };
const mediaGeral = l => l.length ? l.reduce((s, a) => s + a.media, 0) / l.length : 0;

const imgBox = v => `<div class="ph"><b>${esc(v.nome.replace("Volkswagen ", ""))}</b><img src="${v.img}" alt="${esc(v.nome)}" loading="lazy" onerror="this.remove()"></div>`;
const page = document.body.dataset.page;

if (page === "home") {
  const av = $(".avatar");
  if (CONFIG.foto) av.style.backgroundImage = `url(${CONFIG.foto})`; else av.textContent = CONFIG.vendedor[0];
  $("#nome").textContent = CONFIG.vendedor; $("#cargo").textContent = CONFIG.cargo;
  $("#insta").href = CONFIG.instagram;
  $("#zap").href = wa(CONFIG.msgWhats.replace("{veiculo}", "veículo novo"));
  const l = getAvaliacoes();
  $("#nota").textContent = l.length ? `${mediaGeral(l).toFixed(1)} ★ · ${l.length} avaliações` : "Seja o primeiro a avaliar";
}

if (page === "catalogo") {
  const chips = $("#chips"), grid = $("#grid");
  chips.innerHTML = [["todos", "Todos"], ...Object.entries(CATEGORIAS)].map(([k, n], i) => `<button class="chip${i ? "" : " on"}" data-c="${k}">${n}</button>`).join("");
  const draw = c => grid.innerHTML = VEICULOS.filter(v => c === "todos" || v.cat === c).map(v => `
    <a class="card" href="veiculo.html?id=${v.id}">${imgBox(v)}<div class="cb"><span class="cat">${CATEGORIAS[v.cat]}</span><h3>${esc(v.nome)}</h3>
    <div class="chips">${v.versoes.map(x => `<span class="chip v">${esc(x)}</span>`).join("")}</div><span class="go">Ver detalhes</span></div></a>`).join("");
  chips.onclick = e => { const b = e.target.closest("button"); if (!b) return; chips.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.c); };
  draw("todos");
}

if (page === "veiculo") {
  const v = VEICULOS.find(x => x.id === new URLSearchParams(location.search).get("id"));
  if (!v) location.replace("catalogo.html");
  else {
    document.title = `${v.nome} · ${CONFIG.concessionaria}`;
    $("#vei").innerHTML = `${imgBox(v)}<div><span class="cat sub">${CATEGORIAS[v.cat]} · Zero km</span><h1>${esc(v.nome)}</h1>
      <p class="sub">${esc(v.desc)}</p><p><b>Versões</b></p><div class="chips" style="margin-top:8px">${v.versoes.map(x => `<span class="chip v">${esc(x)}</span>`).join("")}</div>
      <button class="btn" id="abrir">Falar com o vendedor</button></div>`;
    $("#versao").innerHTML = `<option value="">Ainda não sei</option>` + v.versoes.map(x => `<option>${esc(x)}</option>`).join("");
    $("#veic").value = v.nome;
    const d = $("#dlg");
    $("#abrir").onclick = () => d.showModal();
    $("#fechar").onclick = () => d.close();
    $("#tel").oninput = e => { let n = e.target.value.replace(/\D/g, "").slice(0, 11); e.target.value = n.replace(/^(\d{2})(\d{4,5})(\d{0,4}).*/, (m, a, b, c) => `(${a}) ${b}${c ? "-" + c : ""}`); };
    $("#form").onsubmit = e => {
      e.preventDefault();
      const ver = $("#versao").value;
      const msg = `Olá, ${CONFIG.vendedor}! Meu nome é ${$("#nome").value.trim()} e tenho interesse no ${v.nome}${ver ? " " + ver : ""}. Meu telefone: ${$("#tel").value}. Pode me passar mais informações?`;
      location.href = wa(msg);
    };
  }
}

if (page === "avaliar") {
  const crit = { atendimento: "Atendimento", conhecimento: "Conhecimento do produto", agilidade: "Agilidade", cordialidade: "Cordialidade" };
  $("#crit").innerHTML = Object.entries(crit).map(([k, n]) => `<div class="crit"><span>${n}</span><div class="rate">${[5, 4, 3, 2, 1].map(i => `<input type="radio" name="${k}" id="${k}${i}" value="${i}" required><label for="${k}${i}" title="${i}">★</label>`).join("")}</div></div>`).join("");
  const render = () => {
    const l = getAvaliacoes();
    $("#avg").innerHTML = `<strong>${l.length ? mediaGeral(l).toFixed(1) : "–"}</strong><div><div class="stars">${stars(mediaGeral(l))}</div>${l.length} ${l.length === 1 ? "avaliação" : "avaliações"}</div>`;
    $("#lista").innerHTML = l.slice(0, 10).map(a => `<div class="rv"><span class="stars">${stars(a.media)}</span> <b>${esc(a.nome || "Cliente")}</b> <small>${new Date(a.data).toLocaleDateString("pt-BR")}</small>${a.comentario ? `<p>${esc(a.comentario)}</p>` : ""}</div>`).join("");
  };
  $("#form").onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target), notas = {}; let s = 0;
    for (const k in crit) { notas[k] = +f.get(k); s += notas[k]; }
    saveAvaliacao({ nome: f.get("nome").trim(), comentario: f.get("comentario").trim(), notas, media: s / 4, data: Date.now() });
    e.target.reset(); $("#ok").hidden = false; render(); scrollTo({ top: 0, behavior: "smooth" });
  };
  render();
}
