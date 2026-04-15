export async function subscribeNewsletter(data) {
  console.log('Newsletter subscribed:', data);

  return new Promise((resolve) => {
    setTimeout(() => resolve(data), 800);
  });
}
