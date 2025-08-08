# Juvinostore Frontend

This repository provides the frontend interface for the **Juvinostore** system.  
It is built using **Next.js**, **TypeScript**, **Tailwind CSS**, and **Ant Design (Antd)**.

With this interface, you can view all orders placed by clients in a Shopify store.

It displays a table with the main information related to all orders:

![Imagem do projeto](./project.png)

---

## 🚀 Getting Started

### ✅ Environment Variables

First, create a `.env` file based on the example provided. Run the following command from the root directory:

```bash
cp .env.example .env
```

Then, edit the `.env` file and set the value of the following variable:

- `NEXT_PUBLIC_API_URL` → The URL where the Juvinostore backend API is running.

---

### 📦 Install Dependencies

Use the command below to install all required dependencies:

```bash
npm install
```

---

### ▶️ Run the Application

To start the development server, run:

```bash
npm run dev
```

The app will be available at: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Ant Design (Antd)](https://ant.design/)
