export default function SimplePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          SEO AI Pro - Test Page
        </h1>
        <p className="text-center text-gray-600 mb-8">
          This is a simple test page to verify the server is working.
        </p>
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4">Server Status</h2>
          <p className="text-green-600 font-medium">✓ Next.js server is running successfully!</p>
          <p className="text-blue-600 font-medium">✓ Page rendering is working!</p>
          <p className="text-purple-600 font-medium">✓ All systems operational!</p>
        </div>
      </div>
    </div>
  )
}