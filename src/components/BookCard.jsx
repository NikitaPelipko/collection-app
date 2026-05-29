import { useState } from 'react'

function BookCard({ book, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    title: book.title,
    description: book.description,
    photo: book.photo
  })

  const handleUpdate = () => {
    if (editData.title.trim() && editData.description.trim()) {
      onUpdate(book.id, editData)
      setIsEditing(false)
    }
  }

  const defaultImage = 'https://placehold.co/400x300/3b82f6/white?text=📚+Book+Cover'

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition">
        <div className="p-6 space-y-4">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({...editData, title: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Название"
          />
          <textarea
            value={editData.description}
            onChange={(e) => setEditData({...editData, description: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder="Описание"
          />
          <input
            type="url"
            value={editData.photo}
            onChange={(e) => setEditData({...editData, photo: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="URL фото"
          />
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Сохранить
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition"
            >
              Отмена
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition transform hover:scale-[1.02] group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={book.photo || defaultImage}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          onError={(e) => {
            e.target.src = defaultImage
          }}
        />
        <div className="absolute top-2 right-2">
          <button
            onClick={() => onDelete(book.id)}
            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition transform hover:scale-110"
            title="Удалить"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
          {book.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {book.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-400">
            Добавлено: {book.date}
          </span>
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm transition flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Редактировать
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard