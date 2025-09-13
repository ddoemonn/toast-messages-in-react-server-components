'use server';

import { cookies } from 'next/headers';

export async function saveBlogPostAction(formData: FormData) {
  const data = Object.fromEntries(formData.entries());

  await toast(`Blog post ${data.title} successfully saved!`);

  // ... save the blog post ...
}

async function toast(message: string) {
  const cookieStore = await cookies();
  const id = crypto.randomUUID();
  cookieStore.set(`toast-${id}`, message, {
    path: '/',
    maxAge: 60 * 60 * 24, // 1 day
  });
}
