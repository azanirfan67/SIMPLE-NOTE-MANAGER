const bcrypt = require('bcryptjs');
const { getUsers, saveUsers } = require('../config/db');

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

class User {
  static findByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  static findById(id) {
    const users = getUsers();
    return users.find(u => u.id === id) || null;
  }

  static async create({ name, email, password }) {
    const users = getUsers();

    if (User.findByEmail(email)) {
      throw new Error('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: generateId(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    // return without password
    const { password: _, ...safeUser } = newUser;
    return safeUser;
  }

  static async comparePassword(plain, hashed) {
    return bcrypt.compare(plain, hashed);
  }
}

module.exports = User;
