import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import logo from "../assets/logonuevo.png"
import "./Login.css"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  return (
    <motion.div
      className="auth-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="auth-card"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

        {/* LOGO */}
        <img 
          src={logo}
          alt="Produforms logo"
          className="logo-card"
        />

        <h2>PRODUFORMS</h2>
        <p className="subtitle">Precisión técnica al servicio de la salud.</p>

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="email"
          placeholder="Correo institucional"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="primary-btn"
        >
          Ingresar
        </motion.button>

        <p className="footer-text">
          ¿No tienes cuenta?{" "}
          <span onClick={() => navigate("/register")}>
            Solicitar acceso
          </span>
        </p>

      </motion.div>
    </motion.div>
  )
}
