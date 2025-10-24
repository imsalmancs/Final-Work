export async function fetchUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  return data.map((item) => ({
    id: item.id,
    name: item.name,
    email: item.email,
    company: item.company.name,
  }));
}
