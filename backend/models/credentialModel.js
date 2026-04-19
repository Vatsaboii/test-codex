export const credentialStore = [
  {
    id: createId(),
    website: "github.com",
    username: "demo-user",
    password: "hunter2",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
  }
];

export function createCredentialModel({ website, username, password }) {
  return {
    id: createId(),
    website: website.trim(),
    username: username.trim(),
    password: password.trim(),
    createdAt: new Date().toISOString()
  };
}

function createId() {
  return `cred_${Math.random().toString(36).slice(2, 10)}`;
}
