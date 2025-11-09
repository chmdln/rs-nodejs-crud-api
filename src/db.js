import { v4 as uuidv4 } from 'uuid';

class Database {
  constructor() {
    this.users = new Map(); 
  }

  async getAllUsers() {
    return Array.from(this.users.values());
  }

  async getUserByUuid(id) {
    const user = this.users.get(id);
    if (!user) {
      const err = new Error('User not found');
      err.statusCode = 404;
      throw err;
    }
    return user;
  }

  async createUser({ username, age, hobbies }) {
    if (!username || typeof age !== 'number' || !Array.isArray(hobbies)) {
      throw new Error('Invalid user data');
    }

    const id = uuidv4();
    const user = { id, username, age, hobbies };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id, { username, age, hobbies }) {
    const user = await this.getUserByUuid(id); 
    const updatedUser = {
      ...user,
      username: username ?? user.username,
      age: age ?? user.age,
      hobbies: hobbies ?? user.hobbies,
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id) {
    await this.getUserByUuid(id); 
    this.users.delete(id);
  }
}

export default new Database(); 