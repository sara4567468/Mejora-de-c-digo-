const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const cors = require('cors');
app.use(cors());

app.use(express.static(path.join(__dirname)));

function validateServerSide(payload) {
  const errors = [];

  const name = String(payload.name || '').trim();
  if (name.length < 2) errors.push({ field: 'name', message: 'Nombre demasiado corto.' });

  const email = String(payload.email || '').trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u;
  if (!emailRe.test(email)) errors.push({ field: 'email', message: 'Email inválido.' });

  const age = Number(payload.age);
  if (!Number.isInteger(age) || age < 18 || age > 120) errors.push({ field: 'age', message: 'Edad fuera de rango (18–120).' });

  const pass = String(payload.password || '');
  const pass2 = String(payload.confirmPassword || '');
  if (pass.length < 8) errors.push({ field: 'password', message: 'Contraseña mínima 8 caracteres.' });
  if (pass !== pass2) errors.push({ field: 'confirmPassword', message: 'Las contraseñas no coinciden.' });

  return errors;
}

app.post('/api/register', (req, res) => {
  const payload = req.body || {};
  const errors = validateServerSide(payload);
  if (errors.length) {
    return res.status(400).json({ status: 400, message: 'Datos inválidos.', errors });
  }

  if (String(payload.email).trim().toLowerCase() === 'ana@mail.com') {
    return res.status(409).json({ status: 409, message: 'El email ya está registrado.' });
  }

  if (String(payload.password).toLowerCase().includes(String(payload.name).toLowerCase().trim())) {
    return res.status(422).json({ status: 422, message: 'La contraseña no debe contener tu nombre.' });
  }

  try {
    const dataPath = path.join(__dirname, 'users.json');
    let users = [];
    if (fs.existsSync(dataPath)) {
      const raw = fs.readFileSync(dataPath, 'utf8') || '[]';
      users = JSON.parse(raw);
    }
    const user = {
      id: Date.now(),
      name: String(payload.name).trim(),
      email: String(payload.email).trim().toLowerCase(),
      age: Number(payload.age)
    };
    users.push(user);
    fs.writeFileSync(dataPath, JSON.stringify(users, null, 2), 'utf8');
  } catch (err) {
    console.error('Error guardando usuario:', err);
    
  }

  return res.status(201).json({ status: 201, message: 'Usuario registrado correctamente.' });
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
