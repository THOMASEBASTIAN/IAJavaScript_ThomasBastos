const API_URL = "https://69389eaa4618a71d77d0d281.mockapi.io/data";


async function crearCliente() {
  const cliente = {
    nombre: document.getElementById("nombre").value.trim(),
    edad: Number(document.getElementById("edad").value),
    producto: document.getElementById("producto").value.trim(),
    precio: Number(document.getElementById("precio").value),
    metodo_pago: document.getElementById("metodo_pago").value,
    fecha_compra: document.getElementById("fecha_compra").value,
    ciudad: document.getElementById("ciudad").value.trim(),
    envio: document.getElementById("envio").value
  };


  if (
    !cliente.nombre ||
    cliente.edad < 18 ||
    !cliente.producto ||
    cliente.precio <= 0 ||
    !cliente.metodo_pago ||
    !cliente.fecha_compra ||
    !cliente.ciudad ||
    !cliente.envio
  ) {
    alert(" Datos inválidos, completa todo correctamente");
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente)
    });

    if (!res.ok) throw new Error("Error al guardar");

    limpiarFormulario();
    cargarClientes();
    alert(" Cliente guardado correctamente");
  } catch (error) {
    console.error(error);
    alert(" Error al guardar el cliente");
  }
}


async function cargarClientes() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    const contenedor = document.getElementById("lista");
    contenedor.innerHTML = "";

    data.forEach(cliente => {
      contenedor.innerHTML += `
        <div class="card">
          <h3>${cliente.nombre}</h3>
          <p>Edad: ${cliente.edad}</p>
          <p>Producto: ${cliente.producto}</p>
          <p>Precio: $${cliente.precio}</p>
          <p>Método de pago: ${cliente.metodo_pago}</p>
          <p>Ciudad: ${cliente.ciudad}</p>
          <p>Envío: ${cliente.envio}</p>
          <button class="delete-btn" onclick="eliminarCliente('${cliente.id}')">Eliminar</button>
        </div>
      `;
    });

  } catch (error) {
    console.error("Error cargando clientes:", error);
  }
}

async function eliminarCliente(id) {
  const confirmar = confirm("¿Seguro que deseas eliminar este cliente?");
  if (!confirmar) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  cargarClientes();
}

function limpiarFormulario() {
  document.querySelectorAll("input, select").forEach(el => el.value = "");
}


cargarClientes();
