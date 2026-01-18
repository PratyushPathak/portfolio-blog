from flask import Flask, request, jsonify
from flask_cors import CORS
from database import init_db, get_db_connection

app = Flask(__name__)
CORS(app)

init_db()

# TODO JWT AUTH
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    
    if not username:
        return jsonify({'error': 'Username required'}), 400
    
    conn = get_db_connection()
    user = conn.execute(
        'SELECT * FROM users WHERE username = ?', (username,)
    ).fetchone()
    conn.close()
    
    if user:
        return jsonify({'message': 'Login successful', 'username': username})
    else:
        return jsonify({'error': 'User not found'}), 404

# Get all blog posts
@app.route('/api/posts', methods=['GET'])
def get_posts():
    conn = get_db_connection()
    posts = conn.execute(
        'SELECT * FROM posts ORDER BY created_at DESC'
    ).fetchall()
    conn.close()
    
    return jsonify([dict(post) for post in posts])

# Get a single blog post
@app.route('/api/posts/<int:post_id>', methods=['GET'])
def get_post(post_id):
    conn = get_db_connection()
    post = conn.execute('SELECT * FROM posts WHERE id = ?', (post_id,)).fetchone()
    conn.close()
    
    if post:
        return jsonify(dict(post))
    else:
        return jsonify({'error': 'Post not found'}), 404

# Create a new blog post
@app.route('/api/posts', methods=['POST'])
def create_post():
    data = request.json
    title = data.get('title')
    content = data.get('content')
    
    if not title or not content:
        return jsonify({'error': 'Title and content required'}), 400
    
    conn = get_db_connection()
    cursor = conn.execute(
        'INSERT INTO posts (title, content) VALUES (?, ?)',
        (title, content)
    )
    conn.commit()
    post_id = cursor.lastrowid
    conn.close()
    
    return jsonify({'id': post_id, 'message': 'Post created'}), 201

# Update a blog post
@app.route('/api/posts/<int:post_id>', methods=['PUT'])
def update_post(post_id):
    data = request.json
    title = data.get('title')
    content = data.get('content')
    
    if not title or not content:
        return jsonify({'error': 'Title and content required'}), 400
    
    conn = get_db_connection()
    conn.execute(
        'UPDATE posts SET title = ?, content = ? WHERE id = ?',
        (title, content, post_id)
    )
    conn.commit()
    conn.close()
    
    return jsonify({'message': 'Post updated'})

# Delete a blog post
@app.route('/api/posts/<int:post_id>', methods=['DELETE'])
def delete_post(post_id):
    conn = get_db_connection()
    conn.execute('DELETE FROM posts WHERE id = ?', (post_id,))
    conn.commit()
    conn.close()
    
    return jsonify({'message': 'Post deleted'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)