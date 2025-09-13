'use server';

export async function saveBlogPostAction(formData: FormData) {
  const data = Object.fromEntries(formData.entries());

  // ... save the blog post ...
}
