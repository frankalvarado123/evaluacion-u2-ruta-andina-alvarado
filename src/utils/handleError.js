// Traduce los errores del servicio y de Mongoose a respuestas HTTP (lo usan todos los controladores)
const handleError = (res, error) => {
  if (error.statusCode) return res.status(error.statusCode).json({ error: error.message });

  // P2.4 · ValidationError de Mongoose → 400 con la lista de mensajes
  if (error.name === "ValidationError") {
    return res.status(400).json({
      error: "Datos inválidos",
      errors: Object.values(error.errors).map((e) => e.message),
    });
  }

  // P2.4 · Índice único repetido (bookingId) → 409
  if (error.code === 11000) {
    return res.status(409).json({ error: "Esta reserva ya tiene una reseña" });
  }

  console.error(error);
  return res.status(500).json({ error: "Error interno del servidor" });
};

module.exports = handleError;