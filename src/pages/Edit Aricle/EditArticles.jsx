import React from 'react'
import EditArticleForm from './EditArticleForm';

export default function EditArticles() {
  return (
    <main className="flex w-full min-h-screen flex-col justify-center p-24 pt-0">
        <div>
            <h2 className='text-4xl font-semibold py-5'>Edit Your Articles</h2>
        </div>
      <EditArticleForm />
    </main>
  );
}
