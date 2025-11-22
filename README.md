## React Redux JWT Authentication Demo

This project is a simple demonstration of React + Redux Toolkit + JWT authentication.
It shows how global authentication state can be managed using Redux, and how a protected component can be displayed only when a user is logged in.

### Features

✔ Fake login returning a mock JWT token
✔ Store token in Redux Toolkit state
✔ Persist authentication using localStorage
✔ Protected page locked behind authentication
✔ Logout function

### How Authentication Works
1. User presses login

A mock login API returns a fake JWT token.

2. Redux stores the token

loginSuccess(token) saves the token into:

Redux state

localStorage

3. Protected page checks Redux state

If loggedIn is false → access denied
If true → content visible

4. Logout clears state

Redux resets token and removes it from localStorage
