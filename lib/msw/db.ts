import { factory, primaryKey } from '@mswjs/data';
import { faker } from '@faker-js/faker';

// Define the mock database schema
export const db = factory({
  post: {
    id: primaryKey(faker.string.uuid),
    title: faker.lorem.sentence,
    content: faker.lorem.paragraphs,
    author: faker.person.fullName,
    createdAt: () => faker.date.recent().toISOString(),
  },
});

// Seed the database with initial data
export function seedDatabase(count: number = 5) {
  // Clear existing data
  db.post.deleteMany({ where: {} });

  // Create new posts
  for (let i = 0; i < count; i++) {
    db.post.create();
  }
}

// Reset the database
export function resetDatabase() {
  db.post.deleteMany({ where: {} });
}

// Seed on initial load
if (typeof window !== 'undefined') {
  seedDatabase();
}
