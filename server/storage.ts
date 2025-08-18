import { type Person, type InsertPerson, people } from "@shared/schema";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { eq, like, and, sql } from "drizzle-orm";
import path from "path";

// Initialize SQLite database
const dbPath = path.join(process.cwd(), "school.db");
const sqlite = new Database(dbPath);
const db = drizzle(sqlite);

// Create table and insert initial data if not exists
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS people (
    id INTEGER PRIMARY KEY,
    full_name TEXT NOT NULL,
    birth_date TEXT NOT NULL,
    gender TEXT NOT NULL,
    nationality TEXT NOT NULL,
    citizenship TEXT NOT NULL,
    pinfl TEXT NOT NULL,
    document_type TEXT NOT NULL,
    document_series TEXT NOT NULL,
    document_number TEXT NOT NULL,
    issued_by TEXT NOT NULL,
    organization TEXT NOT NULL,
    inn TEXT NOT NULL,
    org_region TEXT NOT NULL,
    org_district TEXT NOT NULL,
    class TEXT NOT NULL
  );
`);

// Insert sample data if table is empty
const count = db.select({ count: sql<number>`count(*)` }).from(people).get();
if (count?.count === 0) {
  db.insert(people).values([
    {
      id: 12350311,
      full_name: 'GULOMOVA XURMIDA ULUGBEK QIZI',
      birth_date: '2011-08-21',
      gender: 'Женский',
      nationality: 'Узбек',
      citizenship: 'УЗБЕКИСТАН',
      pinfl: '62108110005044',
      document_type: 'Свидетельство о рождении',
      document_series: 'ww',
      document_number: '737202',
      issued_by: 'ЗАГС',
      organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
      inn: '300454581',
      org_region: 'Ферганская',
      org_district: 'Алтыарыкский',
      class: '7-J'
    },
    {
      id: 12349654,
      full_name: 'KODIRALIYEV YUSUF XOLMATJONOVICH',
      birth_date: '2017-07-27',
      gender: 'Мужской',
      nationality: 'Узбек',
      citizenship: 'УЗБЕКИСТАН',
      pinfl: '52707176900114',
      document_type: 'Свидетельство о рождении',
      document_series: 'ww',
      document_number: '5796527',
      issued_by: 'ЗАГС',
      organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
      inn: '300454581',
      org_region: 'Ферганская',
      org_district: 'Алтыарыкский',
      class: '2-E'
    },
    {
      id: 12342880,
      full_name: 'ХОМИДОВ ИСЛОМЖОН ЯҚУБЖОН ЎҒЛИ',
      birth_date: '2011-02-01',
      gender: 'Мужской',
      nationality: 'Узбек',
      citizenship: 'УЗБЕКИСТАН',
      pinfl: '50102116890016',
      document_type: 'Свидетельство о рождении',
      document_series: 'I-FR',
      document_number: '0530445',
      issued_by: 'ЗАГС',
      organization: '1-sonli umumiy o\'rta ta\'lim maktabi',
      inn: '300454581',
      org_region: 'Ферганская',
      org_district: 'Алтыарыкский',
      class: '8-I'
    }
  ]).run();
}

export interface IStorage {
  getAllPeople(filters?: {
    name?: string;
    class?: string;
    gender?: string;
    limit?: number;
    offset?: number;
  }): Promise<Person[]>;
  getPersonById(id: number): Promise<Person | undefined>;
  createPerson(person: InsertPerson): Promise<Person>;
  updatePerson(id: number, person: Partial<InsertPerson>): Promise<Person | undefined>;
  deletePerson(id: number): Promise<boolean>;
  getClasses(): Promise<Array<{ class: string; studentCount: number }>>;
  getStats(): Promise<{
    totalStudents: number;
    totalClasses: number;
    totalTeachers: number;
    graduates: number;
  }>;
  getTotalCount(filters?: {
    name?: string;
    class?: string;
    gender?: string;
  }): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getAllPeople(filters?: {
    name?: string;
    class?: string;
    gender?: string;
    limit?: number;
    offset?: number;
  }): Promise<Person[]> {
    try {
      // Build SQL query dynamically
      let sqlQuery = "SELECT * FROM people WHERE 1=1";
      const params: any[] = [];
      
      if (filters?.name) {
        sqlQuery += " AND full_name LIKE ?";
        params.push(`%${filters.name}%`);
      }
      if (filters?.class) {
        sqlQuery += " AND class = ?";
        params.push(filters.class);
      }
      if (filters?.gender) {
        sqlQuery += " AND gender = ?";
        params.push(filters.gender);
      }
      
      if (filters?.limit) {
        sqlQuery += " LIMIT ?";
        params.push(filters.limit);
      }
      if (filters?.offset) {
        sqlQuery += " OFFSET ?";
        params.push(filters.offset);
      }
      
      const stmt = sqlite.prepare(sqlQuery);
      return stmt.all(...params) as Person[];
    } catch (error) {
      console.error("Error in getAllPeople:", error);
      return [];
    }
  }

  async getPersonById(id: number): Promise<Person | undefined> {
    try {
      const stmt = sqlite.prepare("SELECT * FROM people WHERE id = ?");
      const result = stmt.get(id) as Person | undefined;
      return result;
    } catch (error) {
      console.error("Error in getPersonById:", error);
      return undefined;
    }
  }

  async createPerson(person: InsertPerson): Promise<Person> {
    try {
      const stmt = sqlite.prepare(`
        INSERT INTO people (
          id, full_name, birth_date, gender, nationality, citizenship, pinfl,
          document_type, document_series, document_number, issued_by, organization,
          inn, org_region, org_district, class
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      stmt.run(
        person.id, person.full_name, person.birth_date, person.gender,
        person.nationality, person.citizenship, person.pinfl, person.document_type,
        person.document_series, person.document_number, person.issued_by,
        person.organization, person.inn, person.org_region, person.org_district,
        person.class
      );
      
      return await this.getPersonById(person.id!) as Person;
    } catch (error) {
      console.error("Error in createPerson:", error);
      throw error;
    }
  }

  async updatePerson(id: number, person: Partial<InsertPerson>): Promise<Person | undefined> {
    try {
      const fields = Object.keys(person).filter(key => person[key as keyof typeof person] !== undefined);
      if (fields.length === 0) return undefined;
      
      const setClause = fields.map(field => `${field} = ?`).join(", ");
      const values = fields.map(field => person[field as keyof typeof person]);
      
      const stmt = sqlite.prepare(`UPDATE people SET ${setClause} WHERE id = ?`);
      const result = stmt.run(...values, id);
      
      if (result.changes > 0) {
        return await this.getPersonById(id);
      }
      return undefined;
    } catch (error) {
      console.error("Error in updatePerson:", error);
      return undefined;
    }
  }

  async deletePerson(id: number): Promise<boolean> {
    try {
      const stmt = sqlite.prepare("DELETE FROM people WHERE id = ?");
      const result = stmt.run(id);
      return result.changes > 0;
    } catch (error) {
      console.error("Error in deletePerson:", error);
      return false;
    }
  }

  async getClasses(): Promise<Array<{ class: string; studentCount: number }>> {
    try {
      const stmt = sqlite.prepare("SELECT class, COUNT(*) as studentCount FROM people GROUP BY class");
      const result = stmt.all() as Array<{ class: string; studentCount: number }>;
      return result;
    } catch (error) {
      console.error("Error in getClasses:", error);
      return [];
    }
  }

  async getStats(): Promise<{
    totalStudents: number;
    totalClasses: number;
    totalTeachers: number;
    graduates: number;
  }> {
    try {
      const totalStudentsStmt = sqlite.prepare("SELECT COUNT(*) as count FROM people");
      const totalStudents = totalStudentsStmt.get() as { count: number };
      
      const totalClassesStmt = sqlite.prepare("SELECT COUNT(DISTINCT class) as count FROM people");
      const totalClasses = totalClassesStmt.get() as { count: number };
      
      const graduatesStmt = sqlite.prepare("SELECT COUNT(*) as count FROM people WHERE class LIKE '11%'");
      const graduates = graduatesStmt.get() as { count: number };
      
      // Approximate teacher count based on classes
      const totalTeachers = Math.ceil(totalClasses.count * 1.8);
      
      return {
        totalStudents: totalStudents.count,
        totalClasses: totalClasses.count,
        totalTeachers,
        graduates: graduates.count
      };
    } catch (error) {
      console.error("Error in getStats:", error);
      return {
        totalStudents: 0,
        totalClasses: 0,
        totalTeachers: 0,
        graduates: 0
      };
    }
  }

  async getTotalCount(filters?: {
    name?: string;
    class?: string;
    gender?: string;
  }): Promise<number> {
    try {
      let sqlQuery = "SELECT COUNT(*) as count FROM people WHERE 1=1";
      const params: any[] = [];
      
      if (filters?.name) {
        sqlQuery += " AND full_name LIKE ?";
        params.push(`%${filters.name}%`);
      }
      if (filters?.class) {
        sqlQuery += " AND class = ?";
        params.push(filters.class);
      }
      if (filters?.gender) {
        sqlQuery += " AND gender = ?";
        params.push(filters.gender);
      }
      
      const stmt = sqlite.prepare(sqlQuery);
      const result = stmt.get(...params) as { count: number };
      return result.count;
    } catch (error) {
      console.error("Error in getTotalCount:", error);
      return 0;
    }
  }
}

export const storage = new DatabaseStorage();
