const STORAGE_KEY = "personas_registro_v1";

const form = document.getElementById("formPersona");
const tablaBody = document.getElementById("tablaPersonas");
const avisoGuardado = document.getElementById("avisoGuardado");
const detalleGuardado = document.getElementById("detalleGuardado");

function obtenerPersonas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function guardarPersonas(personas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(personas));
}

function siguienteCodigo(personas) {
  if (personas.length === 0) return 1;
  const maxCodigo = personas.reduce((max, p) => Math.max(max, Number(p.codigo) || 0), 0);
  return maxCodigo + 1;
}

function escaparTexto(valor) {
  const span = document.createElement("span");
  span.textContent = valor ?? "";
  return span.innerHTML;
}

function mostrarAviso(persona) {
  const campos = [
    ["Código", persona.codigo],
    ["Nombre", persona.nombre],
    ["Edad", persona.edad || "-"],
    ["Ciudad", persona.ciudad || "-"],
    ["Teléfono", persona.telefono || "-"],
    ["Sexo", persona.sexo || "-"],
    ["Email", persona.email || "-"],
    ["Fecha Nac.", persona.fechanac || "-"],
    ["Salario", persona.salario !== "" ? `$${Number(persona.salario).toFixed(2)}` : "-"],
    ["Profesión", persona.profesion || "-"],
  ];

  detalleGuardado.innerHTML = campos
    .map(([etiqueta, valor]) => `<span><strong>${escaparTexto(etiqueta)}:</strong> ${escaparTexto(valor)}</span>`)
    .join("");

  avisoGuardado.classList.add("visible");
}

function renderizarTabla(personas) {
  if (personas.length === 0) {
    tablaBody.innerHTML = `
      <tr>
        <td colspan="10" style="text-align: center; color: #64748b;">
          No hay personas registradas todavía.
        </td>
      </tr>
    `;
    return;
  }

  tablaBody.innerHTML = personas
    .map(
      (p) => `
      <tr>
        <td>${escaparTexto(p.codigo)}</td>
        <td>${escaparTexto(p.nombre)}</td>
        <td>${escaparTexto(p.edad || "-")}</td>
        <td>${escaparTexto(p.ciudad || "-")}</td>
        <td>${escaparTexto(p.telefono || "-")}</td>
        <td>${escaparTexto(p.sexo || "-")}</td>
        <td>${escaparTexto(p.email || "-")}</td>
        <td>${escaparTexto(p.fechanac || "-")}</td>
        <td>${p.salario !== "" ? `$${Number(p.salario).toFixed(2)}` : "-"}</td>
        <td>${escaparTexto(p.profesion || "-")}</td>
      </tr>
    `
    )
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const personas = obtenerPersonas();
  const nuevaPersona = {
    codigo: siguienteCodigo(personas),
    nombre: document.getElementById("nombre").value.trim(),
    edad: document.getElementById("edad").value.trim(),
    ciudad: document.getElementById("ciudad").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    sexo: document.getElementById("sexo").value.trim(),
    email: document.getElementById("email").value.trim(),
    fechanac: document.getElementById("fechanac").value,
    salario: document.getElementById("salario").value.trim(),
    profesion: document.getElementById("profesion").value.trim(),
  };

  if (!nuevaPersona.nombre) return;

  personas.push(nuevaPersona);
  guardarPersonas(personas);
  renderizarTabla(personas);
  mostrarAviso(nuevaPersona);
  form.reset();
  document.getElementById("nombre").focus();
});

renderizarTabla(obtenerPersonas());
