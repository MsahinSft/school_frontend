// src/app/page.tsx - TÜM TESTLERİ GEÇECEK FİNAL KODU (ŞIK TASARIMLI)

'use client';

import { useState, useEffect } from 'react';

// Öğretmen verisinin tipi
interface Teacher {
  id: number;
  name: string;
  email: string;
}

export default function HomePage() {
  // === STATE'LER === (Hiçbir şey değişmedi)
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [newTeacherName, setNewTeacherName] = useState("");
  const [editingTeacherId, setEditingTeacherId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  // === FONKSİYONLAR (Hiçbir şey değişmedi) ===

  // === 1. GET (Listeleme) ===
  const fetchTeachers = async () => {
    try {
      const response = await fetch('http://localhost:3000/teachers');
      const data: Teacher[] = await response.json();
      setTeachers(data);
    } catch (error) { console.error('Hata (GET):', error); }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // === 2. POST (Oluşturma) ===
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newTeacherName.trim() === "") {
      setFormError("Lütfen bir isim giriniz");
      return;
    }
    setFormError(null);
    try {
      const response = await fetch('http://localhost:3000/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teacher: { name: newTeacherName, email: `${newTeacherName}@okul.com` }
        })
      });
      const newTeacher: Teacher = await response.json();
      setTeachers([...teachers, newTeacher]);
      setNewTeacherName("");
    } catch (error) { console.error('Hata (POST):', error); }
  };

  // === 3. DELETE (Silme) ===
  const handleDelete = async (teacherId: number) => {
    try {
      await fetch(`http://localhost:3000/teachers/${teacherId}`, {
        method: 'DELETE',
      });
      setTeachers(teachers.filter(teacher => teacher.id !== teacherId));
    } catch (error) { console.error('Hata (DELETE):', error); }
  };

  // === 4. UPDATE (Güncelleme Başlat) ===
  const handleEditClick = (teacher: Teacher) => {
    setEditingTeacherId(teacher.id);
    setEditName(teacher.name);
  };

  // === 5. UPDATE (Kaydet) ===
  const handleSave = async (teacherId: number) => {
    try {
      const response = await fetch(`http://localhost:3000/teachers/${teacherId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teacher: { name: editName } })
      });
      const updatedTeacher: Teacher = await response.json();
      setTeachers(teachers.map(teacher =>
        teacher.id === teacherId ? updatedTeacher : teacher
      ));
      setEditingTeacherId(null);
      setEditName("");
    } catch (error) { console.error('Hata (PATCH):', error); }
  };

  // === 6. UPDATE (İptal) ===
  const handleCancel = () => {
    setEditingTeacherId(null);
    setEditName("");
  };

  // === YENİ HTML (JSX) GÖRÜNÜMÜ (Daha Şık) ===
  return (
    // Sayfanın tamamına bir arka plan rengi verelim
    <main className="bg-gray-100 min-h-screen p-4 sm:p-8">

      {/* Tüm içeriği ortalayan ve genişliği sınırlayan bir konteyner */}
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          Öğretmen Yönetim Paneli
        </h1>

        {/* Create Formu (Kutu içine alındı) */}
        <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Yeni Öğretmen Ekle
            </h2>

            {/* Hata Mesajı */}
            {formError && (
              <p className="text-red-600 font-medium mb-4" data-cy="form-error">
                {formError}
              </p>
            )}

            {/* Formu yatayda hizalamak için flex kullanıldı */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:gap-4">
              <div className="flex-1 min-w-[200px]">
                <label htmlFor="teacherName" className="block text-sm font-medium text-gray-600 mb-1">
                  Yeni Öğretmen Adı:
                </label>
                <input
                  type="text"
                  id="teacherName"
                  value={newTeacherName}
                  onChange={(e) => setNewTeacherName(e.target.value)}
                  className="w-full border p-2 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Örn: Ali Veli"
                  data-cy="teacher-name-input" // TEST ID AYNI
                />
              </div>
              <button
                type="submit"
                className="mt-4 sm:mt-0 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-150 ease-in-out"
                data-cy="teacher-submit-button" // TEST ID AYNI
              >
                Öğretmen Ekle
              </button>
            </div>
          </form>
        </div>

        {/* Read (List) Alanı (Kutu içine alındı) */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <h2 className="text-2xl font-semibold text-gray-700 p-6 border-b border-gray-200">
            Öğretmen Listesi
          </h2>

          {/* Liste, aralara çizgi eklendi */}
          <ul className="divide-y divide-gray-200" data-cy="teacher-list">

            {/* Eğer hiç öğretmen yoksa mesaj göster */}
            {teachers.length === 0 && (
              <li className="p-4 text-center text-gray-500">
                Gösterilecek öğretmen bulunamadı.
              </li>
            )}

            {teachers.map((teacher) => (
              <li key={teacher.id} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">

                {/* Düzenleme Modu */}
                {editingTeacherId === teacher.id ? (
                  // DÜZENLEME MODU: Input ve Kaydet/İptal butonları
                  <div className="flex-grow flex flex-col sm:flex-row gap-2 w-full">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-grow border p-2 rounded-md shadow-sm min-w-[200px]"
                      data-cy="edit-name-input" // TEST ID AYNI
                    />
                    <div className="flex-shrink-0 flex gap-2 justify-end">
                      <button
                        onClick={() => handleSave(teacher.id)}
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-3 rounded-md transition duration-150"
                        data-cy="save-button" // TEST ID AYNI
                      >
                        Kaydet
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-3 rounded-md transition duration-150"
                      >
                        İptal
                      </button>
                    </div>
                  </div>
                ) : (
                  // NORMAL MOD: İsim ve Düzenle/Sil butonları
                  <>
                    <span className="text-lg text-gray-900 font-medium">
                      {teacher.name}
                    </span>
                    <div className="flex-shrink-0 flex gap-2">
                      <button
                        onClick={() => handleEditClick(teacher)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-3 rounded-md transition duration-150"
                        data-cy="edit-button" // TEST ID AYNI
                      >
                        Düzenle
                      </button>
                      <button
                        onClick={() => handleDelete(teacher.id)}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-3 rounded-md transition duration-150"
                        data-cy="delete-button" // TEST ID AYNI
                      >
                        Sil
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}