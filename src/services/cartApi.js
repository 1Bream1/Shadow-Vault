const BASE_URL = "https://69a6ffd82cd1d055268f8eb0.mockapi.io/api/Cart";

export async function getCart() {
  const res = await fetch(BASE_URL);
  return await res.json();
}

export async function addToCart(item) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  return await res.json();
}

export async function removeFromCart(id) {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
}
