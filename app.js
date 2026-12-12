const API_URL = "/api/personas";

const tablaBody = document.getElementById("tablaPersonas");
const form = document.getElementById("formPersona");
const avisoGuardado = document.getElementById("avisoGuardado");
const detalleGuardado = document.getElementById("detalleGuardado");

function formatearFecha(valor) {
  if (!valor) return "";
  return String(valor).slice(0, 10);
}

function mostrarDatosGuardados(persona) {
  const campos = [
    ["Código", persona.codigo],
    ["Nombre", persona.nombre],
    ["Edad", persona.edad],
    ["Ciudad", persona.ciudad],
    ["Teléfono", persona.telefono],
    ["Sexo", persona.sexo],
    ["Email", persona.email],
    ["Fecha Nac.", formatearFecha(persona.fechanac)],
    ["Salario", persona.salario],
    ["Profesión", persona.profesion]
  ];

  detalleGuardado.innerHTML = campos
    .filter(([, valor]) => valor !== null && valor !== undefined && String(valor).trim() !== "")
    .map(([etiqueta, valor]) => `<span><strong>${etiqueta}:</strong> ${valor}</span>`)
    .join("");

  avisoGuardado.classList.add("visible");
}

async function cargarPersonas() {
  const res = await fetch(API_URL);
  const personas = await res.json();

  tablaBody.innerHTML = "";
  personas.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.codigo ?? ""}</td>
      <td>${p.nombre ?? ""}</td>
      <td>${p.edad ?? ""}</td>
      <td>${p.ciudad ?? ""}</td>
      <td>${p.telefono ?? ""}</td>
      <td>${p.sexo ?? ""}</td>
      <td>${p.email ?? ""}</td>
      <td>${formatearFecha(p.fechanac)}</td>
      <td>${p.salario ?? ""}</td>
      <td>${p.profesion ?? ""}</td>
    `;
    tablaBody.appendChild(tr);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    nombre: document.getElementById("nombre").value.trim(),
    edad: document.getElementById("edad").value,
    ciudad: document.getElementById("ciudad").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    sexo: document.getElementById("sexo").value.trim(),
    email: document.getElementById("email").value.trim(),
    fechanac: document.getElementById("fechanac").value,
    salario: document.getElementById("salario").value,
    profesion: document.getElementById("profesion").value.trim()
  };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    const creada = await res.json();
    mostrarDatosGuardados(creada);
    form.reset();
    await cargarPersonas();
  } else {
    const err = await res.json();
    alert(err.error || "Error al guardar");
  }
});

cargarPersonas();
