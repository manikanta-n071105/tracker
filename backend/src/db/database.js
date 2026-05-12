const { neon } = require('@neondatabase/serverless');
require('dotenv').config();

const sql = neon(process.env.DATABASE_URL);

const initializeDatabase = async () => {
  try {
    // Users table
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    // Java topics table
    await sql`
      CREATE TABLE IF NOT EXISTS java_topics (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        description TEXT,
        category VARCHAR(100) NOT NULL,
        difficulty VARCHAR(20) CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')) DEFAULT 'beginner',
        order_index INTEGER DEFAULT 0
      )
    `;

    // User progress table
    await sql`
      CREATE TABLE IF NOT EXISTS user_progress (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        topic_id INTEGER REFERENCES java_topics(id) ON DELETE CASCADE,
        status VARCHAR(20) CHECK (status IN ('not_started', 'in_progress', 'completed', 'reviewing')) DEFAULT 'not_started',
        notes TEXT,
        completed_at TIMESTAMP WITH TIME ZONE,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        UNIQUE(user_id, topic_id)
      )
    `;

    // Seed default Java topics
    const existingTopics = await sql`SELECT COUNT(*) as count FROM java_topics`;
    if (parseInt(existingTopics[0].count) === 0) {
      await sql`
        INSERT INTO java_topics (title, description, category, difficulty, order_index) VALUES
        ('Java Basics & Syntax', 'Variables, data types, operators, and basic program structure', 'Fundamentals', 'beginner', 1),
        ('Control Flow', 'if/else, switch, loops (for, while, do-while)', 'Fundamentals', 'beginner', 2),
        ('Arrays & Strings', 'Single/multi-dimensional arrays, String manipulation methods', 'Fundamentals', 'beginner', 3),
        ('Methods & Functions', 'Method declaration, parameters, return types, overloading', 'Fundamentals', 'beginner', 4),
        ('OOP: Classes & Objects', 'Class design, object creation, constructors, this keyword', 'OOP', 'beginner', 5),
        ('OOP: Inheritance', 'extends, super, method overriding, polymorphism', 'OOP', 'intermediate', 6),
        ('OOP: Interfaces & Abstract Classes', 'Interface implementation, abstract methods, default methods', 'OOP', 'intermediate', 7),
        ('OOP: Encapsulation', 'Access modifiers, getters/setters, data hiding', 'OOP', 'beginner', 8),
        ('Exception Handling', 'try/catch/finally, custom exceptions, checked vs unchecked', 'Core Java', 'intermediate', 9),
        ('Collections Framework', 'List, Set, Map, Queue - ArrayList, HashMap, LinkedList', 'Core Java', 'intermediate', 10),
        ('Generics', 'Generic classes, methods, wildcards, bounded type parameters', 'Core Java', 'intermediate', 11),
        ('Java 8 Features', 'Lambda expressions, Stream API, Optional, method references', 'Modern Java', 'intermediate', 12),
        ('Functional Interfaces', 'Predicate, Function, Consumer, Supplier, Comparator', 'Modern Java', 'intermediate', 13),
        ('Multithreading & Concurrency', 'Thread lifecycle, synchronization, ExecutorService', 'Advanced', 'advanced', 14),
        ('File I/O & NIO', 'File handling, BufferedReader, Path, Files utility class', 'Advanced', 'intermediate', 15),
        ('Java Memory Model', 'Stack vs Heap, Garbage Collection, memory leaks', 'Advanced', 'advanced', 16),
        ('Design Patterns', 'Singleton, Factory, Builder, Observer, Strategy patterns', 'Advanced', 'advanced', 17),
        ('JDBC & Databases', 'Connecting to databases, PreparedStatement, ResultSet', 'Backend', 'intermediate', 18),
        ('Spring Boot Basics', 'REST controllers, dependency injection, application setup', 'Backend', 'advanced', 19),
        ('Unit Testing with JUnit', 'Test cases, assertions, mocking with Mockito', 'Testing', 'intermediate', 20)
      `;
    }

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
};

module.exports = { sql, initializeDatabase };
