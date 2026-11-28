
export const testData = {
  validUser: {
    username: 'admin@becomeqa.com',
    password: 'testpass123',
  },

  invalidUser: {
    username: 'wrong@email.com',
    password: 'wrongpassword',
  },

  loginScenarios: [
    {
      username: 'wrong@email.com',
      password: 'testpass123',
      description: 'invalid username'
    },
    {
      username: 'admin@becomeqa.com',
      password: 'wrongpassword',
      description: 'invalid password'
    },
    {
      username: 'wrong@email.com',
      password: 'wrongpassword',
      description: 'invalid username and password'
    },
    {
  username: 'usuario.inexistente@test.com',
  password: 'testpass123',
  description: 'nonexistent user'
    },
  ]
};
