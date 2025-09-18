import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

// Define our own SQLite types since they're not exported from expo-sqlite
export interface SQLiteDatabase {
  execAsync: (sql: string, params?: any[]) => Promise<SQLite.SQLiteRunResult>;
  closeAsync: () => Promise<void>;
}

// Custom types to maintain compatibility with old code
export interface SQLTransaction {
  executeSql: (
    sqlStatement: string,
    args?: any[],
    callback?: (transaction: SQLTransaction, resultSet: SQLResultSet) => void,
    errorCallback?: (transaction: SQLTransaction, error: SQLError) => boolean
  ) => void;
}

export interface SQLResultSet {
  insertId?: number;
  rowsAffected: number;
  rows: {
    length: number;
    item: (idx: number) => any;
    _array: any[];
  };
}

export interface SQLError {
  code: number;
  message: string;
}

// Wrapper for database to provide transaction-like API
export class DatabaseWrapper {
  private db: SQLite.SQLiteDatabase;

  constructor(db: SQLite.SQLiteDatabase) {
    this.db = db;
  }

  async transaction(
    callback: (tx: SQLTransaction) => void,
    errorCallback?: (error: SQLError) => void,
    successCallback?: () => void
  ): Promise<void> {
    try {
      // Create a transaction-like object
      const tx: SQLTransaction = {
        executeSql: async (sql: string, args?: any[], onSuccess?: (tx: SQLTransaction, resultSet: SQLResultSet) => void, onError?: (tx: SQLTransaction, error: SQLError) => boolean) => {
          try {
            // For CREATE TABLE statements, just execute without expecting a result
            if (sql.trim().toLowerCase().startsWith('create table')) {
              await this.db.execAsync(sql);
              
              const resultSet: SQLResultSet = {
                insertId: undefined,
                rowsAffected: 0,
                rows: {
                  length: 0,
                  item: (idx: number) => null,
                  _array: []
                }
              };
              
              if (onSuccess) {
                onSuccess(tx, resultSet);
              }
              return;
            }
            
            // For other queries, try to get results
            let rows: any[] = [];
            let insertId: number | undefined = undefined;
            let rowsAffected: number = 0;
            
            if (sql.trim().toLowerCase().startsWith('select')) {
              try {
                rows = await this.db.getAllAsync(sql, args || []);
              } catch (queryError) {
                console.warn('Could not fetch rows for SELECT query:', queryError);
                rows = [];
              }
            } else {
              // For INSERT, UPDATE, DELETE queries
              try {
                const result = await this.db.runAsync(sql, args || []);
                insertId = result.lastInsertRowId;
                rowsAffected = result.changes;
              } catch (runError) {
                console.warn('Could not execute query:', runError);
              }
            }
            
            const resultSet: SQLResultSet = {
              insertId,
              rowsAffected,
              rows: {
                length: rows.length,
                item: (idx: number) => rows[idx],
                _array: rows
              }
            };
            
            if (onSuccess) {
              onSuccess(tx, resultSet);
            }
          } catch (error) {
            console.error('SQL Error:', error, 'in query:', sql, 'with args:', args);
            const sqlError: SQLError = {
              code: 0,
              message: error instanceof Error ? error.message : String(error)
            };
            
            if (onError) {
              onError(tx, sqlError);
            } else if (errorCallback) {
              errorCallback(sqlError);
            }
          }
        }
      };
      
      // Execute the callback with our transaction-like object
      callback(tx);
      
      if (successCallback) {
        successCallback();
      }
    } catch (error: any) {
      console.error('Transaction error:', error);
      if (errorCallback) {
        const sqlError: SQLError = {
          code: 0,
          message: error instanceof Error ? error.message : String(error)
        };
        errorCallback(sqlError);
      }
    }
  }
}

// Open a database connection
export function openDatabase(): DatabaseWrapper | { transaction: () => { executeSql: () => void } } {
  if (Platform.OS === 'web') {
    // SQLite is not supported on web, return a mock database
    return {
      transaction: () => ({
        executeSql: () => {},
      }),
    };
  }

  const db = SQLite.openDatabaseSync('diabeteswell.db');
  return new DatabaseWrapper(db);
}

// Initialize the database with all required tables
export function initDatabase() {
  try {
    const db = openDatabase();

    // Create tables in a transaction
    db.transaction((tx: SQLTransaction) => {
      // Users table - simplified for offline use
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL,
          email TEXT,
          diabetes_type TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP,
          updated_at TEXT
        );`
      );

      // Glucose readings table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS glucose_readings (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT,
          value REAL NOT NULL,
          timestamp TEXT NOT NULL,
          note TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );`
      );

      // Blood pressure readings table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS blood_pressure_readings (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT,
          systolic REAL NOT NULL,
          diastolic REAL NOT NULL,
          timestamp TEXT NOT NULL,
          note TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );`
      );

      // Weight readings table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS weight_readings (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT,
          value REAL NOT NULL,
          timestamp TEXT NOT NULL,
          note TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );`
      );

      // Activity readings table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS activity_readings (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT,
          minutes INTEGER NOT NULL,
          type TEXT NOT NULL,
          timestamp TEXT NOT NULL,
          note TEXT,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );`
      );

      // Reminders table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS reminders (
          id TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          description TEXT,
          time TEXT NOT NULL,
          days TEXT,
          is_enabled INTEGER DEFAULT 1,
          created_at TEXT DEFAULT CURRENT_TIMESTAMP,
          updated_at TEXT
        );`
      );
      
      // AI messages count table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS ai_usage (
          id TEXT PRIMARY KEY NOT NULL,
          month TEXT NOT NULL,
          message_count INTEGER DEFAULT 0,
          last_updated TEXT DEFAULT CURRENT_TIMESTAMP
        );`
      );
    }, (error: SQLError) => {
      console.error('Error creating database tables:', error);
    }, () => {
      console.log('Database initialized successfully');
    });

    return db;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}

// Generate a UUID for use as primary keys
export function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Helper to format date for SQLite
export function formatDateForSQLite(date: Date) {
  return date.toISOString();
}

// Helper to parse date from SQLite
export function parseDateFromSQLite(dateString: string) {
  return new Date(dateString);
}

// Get current month in YYYY-MM format for AI usage tracking
export function getCurrentMonth() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

// Initialize the database when this module is imported
let db: DatabaseWrapper | { transaction: () => { executeSql: () => void } };
try {
  db = initDatabase();
} catch (error) {
  console.warn('Failed to initialize database, using mock database:', error);
  // Fallback to mock database
  db = {
    transaction: () => ({
      executeSql: () => {},
    }),
  };
}
export default db;