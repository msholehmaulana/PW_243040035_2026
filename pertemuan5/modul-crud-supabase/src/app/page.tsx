import { prisma } from "@/lib/prisma";
import { createNote, updateNote, deleteNote } from "./actions";

export default async function HomePage() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 text-slate-800">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-1">
          <h1 className="text-3xl font-bold text-slate-900">
            Aplikasi Catatan
          </h1>
          <p className="text-sm text-slate-500">
            Praktikum Modul 5 — Next.js, Prisma ORM &amp; Supabase
          </p>
        </header>

        {/* Form Tambah Catatan */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold mb-4">Tambah Catatan Baru</h2>
          <form action={createNote} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">Judul</label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="Masukkan judul catatan..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Kategori
                </label>
                <select
                  name="category"
                  defaultValue="Umum"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Umum">Umum</option>
                  <option value="Kuliah">Kuliah</option>
                  <option value="Praktikum">Praktikum</option>
                  <option value="Penting">Penting</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Isi Catatan
              </label>
              <textarea
                name="content"
                rows={3}
                required
                placeholder="Tulis isi catatan di sini..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg transition cursor-pointer"
            >
              Simpan Catatan
            </button>
          </form>
        </section>

        {/* Daftar Catatan */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">
            Daftar Catatan ({notes.length})
          </h2>

          {notes.length === 0 ? (
            <p className="text-center text-sm text-slate-500 bg-white p-8 rounded-xl border border-dashed border-slate-300">
              Belum ada catatan. Silakan tambahkan catatan pertama Anda di atas.
            </p>
          ) : (
            <div className="space-y-4">
              {notes.map((note) => (
                <article
                  key={note.id}
                  className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-xs font-medium bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full mb-1">
                        {note.category}
                      </span>
                      <h3 className="text-base font-semibold text-slate-900">
                        {note.title}
                      </h3>
                    </div>

                    <form action={deleteNote}>
                      <input type="hidden" name="id" value={note.id} />
                      <button
                        type="submit"
                        className="text-xs font-medium text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
                      >
                        Hapus
                      </button>
                    </form>
                  </div>

                  <p className="text-sm text-slate-600 whitespace-pre-line">
                    {note.content}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>
                      {new Date(note.createdAt).toLocaleString("id-ID", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>

                  {/* Form Edit Inline */}
                  <details className="pt-1">
                    <summary className="text-xs font-medium text-amber-600 hover:text-amber-700 cursor-pointer select-none">
                      Edit Catatan
                    </summary>
                    <form
                      action={updateNote}
                      className="mt-3 pt-3 border-t border-slate-100 space-y-3"
                    >
                      <input type="hidden" name="id" value={note.id} />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          name="title"
                          defaultValue={note.title}
                          required
                          className="sm:col-span-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                        />
                        <select
                          name="category"
                          defaultValue={note.category}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm bg-white"
                        >
                          <option value="Umum">Umum</option>
                          <option value="Kuliah">Kuliah</option>
                          <option value="Praktikum">Praktikum</option>
                          <option value="Penting">Penting</option>
                        </select>
                      </div>
                      <textarea
                        name="content"
                        rows={2}
                        defaultValue={note.content}
                        required
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                      <button
                        type="submit"
                        className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition cursor-pointer"
                      >
                        Simpan Perubahan
                      </button>
                    </form>
                  </details>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
