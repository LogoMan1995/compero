// Заглушка для Drizzle ORM схем (User и Product)
// Здесь позже опишем реальные таблицы.

export interface UserSchema {
  id: string;
  email: string;
  passwordHash: string;
  role: "admin" | "user";
  createdAt: Date;
}

export interface ProductSchema {
  id: string;
  imageUrl: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  origin: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

