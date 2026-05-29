import { useState } from 'react'
import BookCard from './components/BookCard'
import BookForm from './components/BookForm'
import SearchBar from './components/SearchBar'

function App() {
  const [books, setBooks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('date') 

  const addBook = (newBook) => {
    setBooks([...books, { 
      ...newBook, 
      id: Date.now(),
      date: new Date().toLocaleString()
    }])
  }

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id))
  }

  const updateBook = (id, updatedBook) => {
    setBooks(books.map(book => 
      book.id === id ? { ...book, ...updatedBook } : book
    ))
  }

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title)
    } else if (sortBy === 'description') {
      return a.description.localeCompare(b.description)
    } else {
      return b.id - a.id
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <header className="bg-white shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Моя коллекция книг
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Управляйте своей библиотекой с лёгкостью
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-12">
          <BookForm onAddBook={addBook} />
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          
          <div className="flex items-center gap-3">
            <label className="text-gray-700 font-medium">Сортировать:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="date">По дате (новые)</option>
              <option value="title">По названию</option>
              <option value="description">По описанию</option>
            </select>
          </div>
        </div>

        <div className="mb-6 text-gray-600">
          Найдено книг: {sortedBooks.length} из {books.length}
        </div>

        {sortedBooks.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">
              {books.length === 0 ? 'Нет книг в коллекции' : 'Ничего не найдено'}
            </h3>
            <p className="text-gray-500">
              {books.length === 0 
                ? 'Добавьте первую книгу, используя форму выше' 
                : 'Попробуйте изменить параметры поиска'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedBooks.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onDelete={removeBook}
                onUpdate={updateBook}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App