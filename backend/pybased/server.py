from fastapi import FastAPI
app = FastAPI()
users = []
id=0


@app.get("/")
def greet():
    return 'Hello, World!'

@app.get("/greet/{name}")      #function should be unique and not conflict with other functions
def greetByName(name: str):
    return f'Hello, {name}!'   #format string


@app.get("/api/v1/users")
def getAllUsers():
    return users


@app.get("/api/v1/users/{id}")  
def getUserById(id: int):
    # Placeholder function to retrieve user by ID
    for user in users:
        if user["id"] == id:
            return user
    return None  # Return None if user not found




@app.post("/api/v1/users")
def createUser(user_obj: dict): 
    global id           #request body
    first_name, last_name = user_obj["first_name"].user_obj["last_name"]
    users.append({
        "id": len(users) + 1,
        "first_name": first_name,
        "last_name": last_name
    })
    id+=1


