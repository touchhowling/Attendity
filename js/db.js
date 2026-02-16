/**
 * ATTENDENCY - IndexedDB Database Manager
 * Handles local data persistence for students, classes, and attendance
 */

const DB_NAME = 'AttendencyDB';
const DB_VERSION = 1;

let db = null;

// Initialize database
async function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            const db = event.target.result;

            // Students store
            if (!db.objectStoreNames.contains('students')) {
                const studentStore = db.createObjectStore('students', { keyPath: 'id', autoIncrement: true });
                studentStore.createIndex('rollNumber', 'rollNumber', { unique: true });
                studentStore.createIndex('className', 'className', { unique: false });
                studentStore.createIndex('name', 'name', { unique: false });
            }

            // Classes store
            if (!db.objectStoreNames.contains('classes')) {
                const classStore = db.createObjectStore('classes', { keyPath: 'id', autoIncrement: true });
                classStore.createIndex('name', 'name', { unique: true });
            }

            // Attendance store
            if (!db.objectStoreNames.contains('attendance')) {
                const attendanceStore = db.createObjectStore('attendance', { keyPath: 'id', autoIncrement: true });
                attendanceStore.createIndex('classId', 'classId', { unique: false });
                attendanceStore.createIndex('date', 'date', { unique: false });
                attendanceStore.createIndex('studentId', 'studentId', { unique: false });
            }
        };
    });
}

// Student operations
async function addStudent(student) {
    const tx = db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
        const request = store.add(student);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getStudent(id) {
    const tx = db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
        const request = store.get(id);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getAllStudents() {
    const tx = db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getStudentsByClass(className) {
    const tx = db.transaction('students', 'readonly');
    const store = tx.objectStore('students');
    const index = store.index('className');
    return new Promise((resolve, reject) => {
        const request = index.getAll(className);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function updateStudent(id, updates) {
    const student = await getStudent(id);
    const updatedStudent = { ...student, ...updates };
    const tx = db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
        const request = store.put(updatedStudent);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function deleteStudent(id) {
    const tx = db.transaction('students', 'readwrite');
    const store = tx.objectStore('students');
    return new Promise((resolve, reject) => {
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

// Class operations
async function addClass(classData) {
    const tx = db.transaction('classes', 'readwrite');
    const store = tx.objectStore('classes');
    return new Promise((resolve, reject) => {
        const request = store.add(classData);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getAllClasses() {
    const tx = db.transaction('classes', 'readonly');
    const store = tx.objectStore('classes');
    return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// Attendance operations
async function saveAttendance(attendanceRecord) {
    const tx = db.transaction('attendance', 'readwrite');
    const store = tx.objectStore('attendance');
    return new Promise((resolve, reject) => {
        const request = store.add(attendanceRecord);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getAttendanceByClass(classId) {
    const tx = db.transaction('attendance', 'readonly');
    const store = tx.objectStore('attendance');
    const index = store.index('classId');
    return new Promise((resolve, reject) => {
        const request = index.getAll(classId);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getAttendanceByDate(date) {
    const tx = db.transaction('attendance', 'readonly');
    const store = tx.objectStore('attendance');
    const index = store.index('date');
    return new Promise((resolve, reject) => {
        const request = index.getAll(date);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function getAttendanceByStudent(studentId) {
    const tx = db.transaction('attendance', 'readonly');
    const store = tx.objectStore('attendance');
    const index = store.index('studentId');
    return new Promise((resolve, reject) => {
        const request = index.getAll(studentId);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}
