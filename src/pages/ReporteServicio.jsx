import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import SignatureCanvas from "react-signature-canvas";
import "./ReporteServicio.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

function ReporteServicio() {
  const navigate = useNavigate();
  const reporteRef = useRef(null);

  // refs de firmas
  const firmaIngenieroRef = useRef(null);
  const firmaClienteRef = useRef(null);

  const [fechaHora, setFechaHora] = useState("");

  useEffect(() => {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString("es-CO");
    const hora = ahora.toLocaleTimeString("es-CO");
    setFechaHora(`${fecha} ${hora}`);
  }, []);

  const generarPDF = async () => {
    const element = reporteRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("Reporte_Servicio.pdf");
  };

  const limpiarFirmas = () => {
    firmaIngenieroRef.current?.clear();
    firmaClienteRef.current?.clear();
  };

  return (
    <>
      {/* ===== BOTONES (NO VAN AL PDF) ===== */}
      <div className="acciones no-print">
        <button className="btn-volver" onClick={() => navigate("/login")}>
          ⬅ Volver al login
        </button>

        <button className="btn-pdf" onClick={generarPDF}>
          📄 Generar PDF
        </button>

        <button className="btn-limpiar" onClick={limpiarFirmas}>
          🧹 Limpiar firmas
        </button>
      </div>

      {/* ===== REPORTE (ESTO SÍ VA AL PDF) ===== */}
      <div className="reporte" ref={reporteRef}>
        <header className="encabezado">
          <h2>INGEMEDICAL ADAMES S.A.S</h2>
          <p>ASESORÍAS, MANTENIMIENTO Y DOTACIÓN DE EQUIPOS BIOMÉDICOS</p>
          <p>NIT: 900.120.879-6</p>

          <div className="reporte-numero">
            <strong>REPORTE DE SERVICIO No.</strong>
            <input type="text" />
          </div>
        </header>

        <section>
          <h3>1. Clasificación del Servicio</h3>

          <div className="checkbox-group">
            <label><input type="checkbox" /> Preventivo</label>
            <label><input type="checkbox" /> Correctivo</label>
            <label><input type="checkbox" /> Entrega / Instalación</label>
            <label><input type="checkbox" /> Capacitación</label>
            <label><input type="checkbox" /> Garantía</label>
            <label><input type="checkbox" /> Contrato</label>
            <label><input type="checkbox" /> Factura</label>
            <label><input type="checkbox" /> Otro</label>
          </div>

          <div className="grid-3">
            <input placeholder="Ingeniero / Técnico" />
            <input placeholder="Ciudad / Municipio" />
            <input value={fechaHora} disabled />
          </div>
        </section>

        <section>
          <h3>2. Datos del Cliente</h3>

          <div className="grid-2">
            <input placeholder="Nombre del Cliente" />
            <input placeholder="Teléfono" />
          </div>

          <div className="grid-2">
            <input placeholder="Funcionario de contacto" />
            <input placeholder="Cargo" />
          </div>
        </section>

        <section>
          <h3>3. Datos del Equipo</h3>

          <div className="grid-2">
            <input placeholder="Nombre del equipo" />
            <input placeholder="No. Contrato" />
          </div>

          <div className="grid-4">
            <input placeholder="Ubicación" />
            <input placeholder="Marca" />
            <input placeholder="Modelo" />
            <input placeholder="Serie" />
          </div>
        </section>

        <section>
          <h3>4. Descripción del Servicio</h3>

          <textarea placeholder="4.1 Diagnóstico" rows={3} />

          <h4>4.2 Procedimiento realizado</h4>
          <div className="checkbox-columns">
            <label><input type="checkbox" /> Revisión inicial del equipo</label>
            <label><input type="checkbox" /> Mantenimiento según protocolo</label>
            <label><input type="checkbox" /> Sistema eléctrico</label>
            <label><input type="checkbox" /> Sistema mecánico</label>
            <label><input type="checkbox" /> Sistema electrónico</label>
            <label><input type="checkbox" /> Sistema óptico</label>
            <label><input type="checkbox" /> Pruebas finales</label>
            <label><input type="checkbox" /> Validación y puesta en marcha</label>
          </div>
        </section>

        <section>
          <h3>5. Cambio o instalación de partes</h3>

          <table>
            <thead>
              <tr>
                <th>Cantidad</th>
                <th>Descripción</th>
                <th>No. Parte</th>
                <th>No. Serie</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input /></td>
                <td><input /></td>
                <td><input /></td>
                <td><input /></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h3>6. Observaciones</h3>
          <textarea rows={4} />
        </section>

        {/* ===== FIRMAS DIGITALES ===== */}
        <section className="firmas">
          <div>
            <p>Ingeniero Técnico</p>
            <SignatureCanvas
              ref={firmaIngenieroRef}
              penColor="black"
              canvasProps={{ width: 300, height: 120, className: "firma-canvas" }}
            />
          </div>

          <div>
            <p>Cliente</p>
            <SignatureCanvas
              ref={firmaClienteRef}
              penColor="black"
              canvasProps={{ width: 300, height: 120, className: "firma-canvas" }}
            />
          </div>
        </section>
      </div>
    </>
  );
}

export default ReporteServicio;
