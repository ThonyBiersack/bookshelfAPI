```mermaid
sequenceDiagram
    participant Client
    participant Router
    participant registerHandler
    participant Zod
    participant bcrypt
    participant UserModel
    participant MongoDB

    Client->>Router: POST /register<br/>{email, username, password}
    Router->>registerHandler: Forward request
    
    registerHandler->>Zod: Validate input data
    alt Validation Failed
        Zod-->>registerHandler: Throw error
        registerHandler-->>Client: 400 Bad Request<br/>{error: validation message}
    end
    
    Zod-->>registerHandler: Valid data
    
    registerHandler->>UserModel: findOne({$or: [email, username]})
    UserModel->>MongoDB: Query existing user
    MongoDB-->>UserModel: Return result
    
    alt User Already Exists
        UserModel-->>registerHandler: User found
        registerHandler-->>Client: 400 Bad Request<br/>{error: "Email/Username sudah digunakan"}
    end
    
    UserModel-->>registerHandler: No user found
    
    registerHandler->>bcrypt: hash(password, 10)
    bcrypt-->>registerHandler: Hashed password
    
    registerHandler->>UserModel: create({email, username, hashedPassword})
    UserModel->>MongoDB: Insert new user
    MongoDB-->>UserModel: User created
    UserModel-->>registerHandler: New user object
    
    registerHandler-->>Client: 201 Created<br/>{message: "User berhasil dibuat"}
```