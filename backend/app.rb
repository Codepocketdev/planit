require 'sinatra'
require 'sqlite3'
require 'json'

set :bind, '0.0.0.0'
set :port, 4567

# Disable rack-protection so POST requests from React don't get blocked
disable :protection

# CORS headers on every request
before do
  headers 'Access-Control-Allow-Origin' => '*',
          'Access-Control-Allow-Methods' => ['OPTIONS', 'GET', 'POST', 'PUT', 'DELETE'],
          'Access-Control-Allow-Headers' => 'Content-Type, Authorization'
end

# Handle preflight OPTIONS requests
options '*' do
  200
end

# Setup database
db = SQLite3::Database.new 'todos.db'
db.execute <<-SQL
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    task TEXT NOT NULL,
    category TEXT DEFAULT 'general',
    priority TEXT DEFAULT 'medium',
    due_time TEXT,
    done INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    duration_minutes INTEGER
  );
SQL

# Get all todos
get '/todos' do
  content_type :json
  todos = db.execute('SELECT * FROM todos ORDER BY created_at DESC')
  todos.map do |row|
    {
      id: row[0],
      task: row[1],
      category: row[2],
      priority: row[3],
      due_time: row[4],
      done: row[5] == 1,
      created_at: row[6],
      duration_minutes: row[7]
    }
  end.to_json
end

# Add a todo
post '/todos' do
  content_type :json
  request.body.rewind
  data = JSON.parse(request.body.read)
  db.execute(
    'INSERT INTO todos (task, category, priority, due_time, duration_minutes) VALUES (?, ?, ?, ?, ?)',
    [data['task'], data['category'] || 'general', data['priority'] || 'medium', data['due_time'], data['duration_minutes']]
  )
  { message: 'Todo added', id: db.last_insert_row_id }.to_json
end

# Update a todo
put '/todos/:id' do
  content_type :json
  request.body.rewind
  data = JSON.parse(request.body.read) rescue {}
  done_val = data['done'] == false ? 0 : 1
  db.execute('UPDATE todos SET done = ? WHERE id = ?', [done_val, params[:id].to_i])
  { message: 'Todo updated' }.to_json
end

# Delete a todo
delete '/todos/:id' do
  content_type :json
  db.execute('DELETE FROM todos WHERE id = ?', params[:id].to_i)
  { message: 'Todo deleted' }.to_json
end

