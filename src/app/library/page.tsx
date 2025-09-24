import { Search, Filter, BookOpen, Users, Star, Clock } from "lucide-react";

export default function LibraryPage() {
  const mockDecks = [
    {
      id: 1,
      title: "Spanish Vocabulary - Beginner",
      description: "Essential Spanish words for beginners",
      cards: 50,
      author: "Maria Garcia",
      rating: 4.8,
      category: "Languages",
      lastStudied: "2 days ago",
      isPublic: true
    },
    {
      id: 2,
      title: "Chemistry Formulas",
      description: "Important chemistry formulas and equations",
      cards: 75,
      author: "Dr. Smith",
      rating: 4.9,
      category: "Science",
      lastStudied: "1 week ago",
      isPublic: false
    },
    {
      id: 3,
      title: "JavaScript Concepts",
      description: "Core JavaScript programming concepts",
      cards: 120,
      author: "CodeMaster",
      rating: 4.7,
      category: "Programming",
      lastStudied: "Yesterday",
      isPublic: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Your Library
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Manage your flashcard decks and discover new ones from the community.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search your decks..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-all">
            <Filter className="w-5 h-5" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Decks", value: "12", color: "text-blue-600" },
          { label: "Total Cards", value: "1,247", color: "text-purple-600" },
          { label: "Study Streak", value: "5 days", color: "text-green-600" },
          { label: "Mastery Rate", value: "89%", color: "text-indigo-600" }
        ].map((stat, index) => (
          <div key={index} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 text-center">
            <div className={`text-2xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Deck Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockDecks.map((deck) => (
          <div
            key={deck.id}
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-gray-500 bg-blue-100 px-2 py-1 rounded-full">
                  {deck.category}
                </span>
              </div>
              {deck.isPublic && (
                <Users className="w-5 h-5 text-green-600" title="Public deck" />
              )}
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">{deck.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{deck.description}</p>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">{deck.cards} cards</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-gray-600">{deck.rating}</span>
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">by {deck.author}</span>
                <div className="flex items-center space-x-1 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>{deck.lastStudied}</span>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-300">
                Study Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Deck Button */}
      <div className="text-center mt-12">
        <button className="bg-white/80 backdrop-blur-sm border-2 border-dashed border-gray-300 p-8 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-300 group">
          <Plus className="w-12 h-12 text-gray-400 group-hover:text-blue-500 mx-auto mb-4 transition-colors" />
          <div className="text-lg font-semibold text-gray-600 group-hover:text-blue-600 transition-colors">
            Create New Deck
          </div>
        </button>
      </div>
    </div>
  );
}
