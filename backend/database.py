import sqlite3

def init_db():
    """Create the database and tables if they don't exist"""
    conn = sqlite3.connect('blog.db')
    cursor = conn.cursor()
    
    # Create posts table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS posts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create users table (simple version)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL
        )
    ''')
    
    # Insert a default admin user if none exists
    cursor.execute('SELECT * FROM users WHERE username = ?', ('admin',))
    if not cursor.fetchone():
        cursor.execute('INSERT INTO users (username) VALUES (?)', ('admin',))
    
    conn.commit()
    conn.close()

def get_db_connection():
    """Get a connection to the database"""
    conn = sqlite3.connect('blog.db')
    conn.row_factory = sqlite3.Row  # Return rows as dictionaries
    return conn