const API_URL = "/api/personas";

const tablaBody = document.getElementById("tablaPersonas");
const form = document.getElementById("formPersona");

function formatearFecha(valor) {
  if (!valor) return "";
  return String(valor).slice(0, 10);
}

async function cargarPersonas() {
  const res = await fetch(API_URL);
  const personas = await res.json();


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
    form.reset();
    await cargarPersonas();
  } else {
    const err = await res.json();
    alert(err.error || "Error al guardar");
  }
});

cargarPersonas();
