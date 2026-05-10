export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <section className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl p-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Us</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            We are dedicated to providing the best services for our customers. Our mission is to deliver quality, trust, and customer satisfaction through professional solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-semibold mb-3 text-blue-600">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To create reliable and modern solutions that help customers achieve their goals efficiently.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-semibold mb-3 text-blue-600">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become a trusted and innovative platform recognized for excellence and customer care.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-semibold mb-3 text-blue-600">Why Choose Us</h3>
            <p className="text-gray-600 leading-relaxed">
              We focus on quality service, responsive support, and delivering an exceptional experience.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
