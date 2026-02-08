/**
 * Simulates network delay (2-3 seconds) to mimic a real API service.
 */
export function delay(): Promise<void> {
  const ms = 2000 + Math.random() * 1000;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface User {
  id: string;
  name: string;
  age: number;
  gender: string;
  profession: string;
  city: string;
  state: string;
  country: string;
  phoneNo: string;
}

export const users: User[] = [
  {
    id: "1",
    name: "Emma Johnson",
    age: 34,
    gender: "Female",
    profession: "Software Engineer",
    city: "San Francisco",
    state: "California",
    country: "United States",
    phoneNo: "+1-415-555-0123",
  },
  {
    id: "2",
    name: "James Wilson",
    age: 28,
    gender: "Male",
    profession: "Product Designer",
    city: "Austin",
    state: "Texas",
    country: "United States",
    phoneNo: "+1-512-555-0456",
  },
  {
    id: "3",
    name: "Sofia Martinez",
    age: 41,
    gender: "Female",
    profession: "Data Scientist",
    city: "Barcelona",
    state: "Catalonia",
    country: "Spain",
    phoneNo: "+34-93-555-0789",
  },
  {
    id: "4",
    name: "Liam O'Brien",
    age: 25,
    gender: "Male",
    profession: "Frontend Developer",
    city: "Dublin",
    state: "Leinster",
    country: "Ireland",
    phoneNo: "+353-1-555-0321",
  },
  {
    id: "5",
    name: "Yuki Tanaka",
    age: 31,
    gender: "Female",
    profession: "UX Researcher",
    city: "Tokyo",
    state: "Tokyo",
    country: "Japan",
    phoneNo: "+81-3-5550-6543",
  },
];

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  inStock: boolean;
}

export const products: Product[] = [
  { id: "p1", name: "Wireless Headphones", category: "Electronics", price: 149.99, currency: "USD", inStock: true },
  { id: "p2", name: "Mechanical Keyboard", category: "Electronics", price: 89.5, currency: "USD", inStock: true },
  { id: "p3", name: "Desk Lamp", category: "Home", price: 45.0, currency: "USD", inStock: false },
  { id: "p4", name: "Notebook Set", category: "Office", price: 12.99, currency: "USD", inStock: true },
  { id: "p5", name: "Water Bottle", category: "Lifestyle", price: 24.99, currency: "USD", inStock: true },
];

export interface Post {
  id: string;
  title: string;
  author: string;
  excerpt: string;
  publishedAt: string;
  tags: string[];
}

export const posts: Post[] = [
  {
    id: "post-1",
    title: "Getting Started with Next.js",
    author: "Emma Johnson",
    excerpt: "A beginner-friendly guide to building modern web applications with Next.js and the App Router.",
    publishedAt: "2025-01-15",
    tags: ["nextjs", "react", "web"],
  },
  {
    id: "post-2",
    title: "API Design Best Practices",
    author: "James Wilson",
    excerpt: "Learn how to design RESTful APIs that are consistent, predictable, and easy to consume.",
    publishedAt: "2025-01-20",
    tags: ["api", "rest", "backend"],
  },
  {
    id: "post-3",
    title: "Deploying to Vercel",
    author: "Sofia Martinez",
    excerpt: "Step-by-step guide to deploying your Next.js application on Vercel with zero configuration.",
    publishedAt: "2025-02-01",
    tags: ["vercel", "deployment", "devops"],
  },
];

export interface Stats {
  totalUsers: number;
  totalProducts: number;
  totalPosts: number;
  lastUpdated: string;
}

export function getStats(): Stats {
  return {
    totalUsers: users.length,
    totalProducts: products.length,
    totalPosts: posts.length,
    lastUpdated: new Date().toISOString(),
  };
}
