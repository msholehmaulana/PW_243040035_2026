'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createNote(formData: FormData) {
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const category = (formData.get('category') as string) || 'Umum'

  if (!title?.trim() || !content?.trim()) return

  await prisma.note.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      category,
    },
  })

  revalidatePath('/')
}

export async function updateNote(formData: FormData) {
  const id = Number(formData.get('id'))
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const category = (formData.get('category') as string) || 'Umum'

  if (!id || !title?.trim() || !content?.trim()) return

  await prisma.note.update({
    where: { id },
    data: {
      title: title.trim(),
      content: content.trim(),
      category,
    },
  })

  revalidatePath('/')
}

export async function deleteNote(formData: FormData) {
  const id = Number(formData.get('id'))
  if (!id) return

  await prisma.note.delete({
    where: { id },
  })

  revalidatePath('/')
}