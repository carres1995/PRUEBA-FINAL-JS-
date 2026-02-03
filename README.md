##### TASKS PROJECT
### BY CARLOS ANDRÉS RESTREPO
### CARPET STRUCTURE

|js- |admin |admin.js

|user |user.js

|auth.js

|guard.js

|url.js

|templates |admin.html

|registration.html

|user.html
|db.json
|index.html
|README.md

Data persistence with localStorage and deletion upon logout
Roles (administrator, user)
REST API with JSON server (users, tasks)
Data: tasks (id, name, task type, assigned, status, priority, date)
users (id, name, email, password, role)

index.html (load login)
register.html (creates users, exclusive creation for users, admin created internally)
user.html (loads users (from the dashboard))
admin.html (administration panel)

user functions (manages own tasks (CRUD), updates status, deletes task by ID)
admin functions (views all tasks)