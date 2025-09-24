import { Plus, Upload, Wand2, BookOpen } from "lucide-react";

export default function CreatePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Create Flashcards
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Build your perfect study deck with our powerful creation tools. Multiple ways to get started.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          {
            icon: Plus,
            title: "Manual Entry",
            description: "Create cards one by one with full control over content",
            color: "from-green-600 to-green-700"
          },
          {
            icon: Upload,
            title: "Import File",
            description: "Upload CSV, Excel, or text files to create multiple cards",
            color: "from-blue-600 to-blue-700"
          },
          {
            icon: Wand2,
            title: "AI Generate",
            description: "Let AI create cards from your notes or textbook content",
            color: "from-purple-600 to-purple-700"
          },
          {
            icon: BookOpen,
            title: "From Template",
            description: "Start with pre-made templates for common subjects",
            color: "from-indigo-600 to-indigo-700"
          }
        ].map((method, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group text-center"
          >
            <div className={`bg-gradient-to-r ${method.color} p-4 rounded-xl w-fit mx-auto mb-4 group-hover:scale-110 transition-transform`}>
              <method.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">{method.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{method.description}</p>
          </div>
        ))}
      </div>

      {/* Quick Create Form */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Quick Create
        </h2>
        <div className="space-y-6">
          <div>
            <label htmlFor="deck-name" className="block text-sm font-medium text-gray-700 mb-2">
              Deck Name
            </label>
            <input
              type="text"
              id="deck-name"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="e.g., Spanish Vocabulary, Chemistry Formulas"
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="front" className="block text-sm font-medium text-gray-700 mb-2">
                Front (Question)
              </label>
              <textarea
                id="front"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Enter the question or term..."
              />
            </div>
            
            <div>
              <label htmlFor="back" className="block text-sm font-medium text-gray-700 mb-2">
                Back (Answer)
              </label>
              <textarea
                id="back"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Enter the answer or definition..."
              />
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
              Add Card
            </button>
            <button className="bg-white text-gray-700 px-8 py-3 rounded-full font-semibold border border-gray-300 hover:bg-gray-50 hover:scale-105 transition-all duration-300">
              Save Deck
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
