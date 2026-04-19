# Kata de metodos de authenticacion en nestjs.
En este ejercicio realizare un modulo de authenticaicon el cual poseera varios metodos de auntenticacion.

## Autheticacion por sesion:
La forma basica de authenticacion. 
que consiste en que una vez validados los datos del usuario
se crea un session id, que se le devuelve en una cookie y este
usuario usa ese session id para interactuar con el sistema

Pasos generales del framework:
- user -> send credentials to auth/login path
- router hendle auth/lgin path request -> call AuthController::login method

Pasos 
- AuthCotroller::login 
- -> validate credentials 
  - -> Verify user is created
  - -> Verify password is equal
- > build sessionId. 
- -> return session-cookie.
