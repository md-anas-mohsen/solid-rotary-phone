function getUserRole(userId, mockData) {
  const user = mockData.users.find((u) => u.id === userId);
  return user ? user.role : null;
}

module.exports = { getUserRole };
