import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Star, Globe, Zap, Users, ArrowRight, CheckCircle, Play, Download } from 'lucide-react'
import './App.css'

function App() {
  const products = [
    {
      id: 1,
      title: "Comprehensive AI Guide",
      description: "A comprehensive guide to artificial intelligence with practical tools and advanced strategies.",
      price: "$14.99",
      originalPrice: "$19.99",
      category: "Course",
      badge: "Bestseller",
      features: ["50+ AI Tools", "Step-by-step tutorials", "Real-world examples"]
    },
    {
      id: 2,
      title: "Ultimate Automation Pack",
      description: "10 done-for-you workflows to automate your business and save 20+ hours per week.",
      price: "$22.99",
      originalPrice: "$29.99",
      category: "Templates",
      badge: "New",
      features: ["10 Workflows", "Email templates", "Social media automation"]
    },
    {
      id: 3,
      title: "90-Day Global Planner",
      description: "The exact planner used to scale Infinity Empire from local to global.",
      price: "$8.99",
      originalPrice: "$12.99",
      category: "Planner",
      badge: "Popular",
      features: ["90-day roadmap", "Weekly goals", "Progress tracking"]
    }
  ]

  const bundles = [
    {
      id: 1,
      title: "AI Mastery Bundle",
      description: "AI Guide + Chatbot + 50 Winning Prompts - Become an AI expert!",
      price: "$31.99",
      originalPrice: "$49.99",
      savings: "35% OFF",
      products: ["AI Guide", "Quick Chatbot", "50 Winning Prompts"]
    },
    {
      id: 2,
      title: "The Ultimate Bundle",
      description: "All our products at a special price - 50% savings!",
      price: "$85.99",
      originalPrice: "$170.99",
      savings: "50% OFF",
      products: ["All Courses", "All Templates", "All Planners", "Bonus Materials"]
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Digital Entrepreneur",
      content: "I launched my first course in a week thanks to Infinity Empire. The templates are incredible!",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Small Business Owner",
      content: "Best automation templates I've ever used. Saved me 15 hours per week.",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "Freelancer",
      content: "The AI guide transformed how I work. Now I'm 3x more productive.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Infinity Empire</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#products" className="text-slate-300 hover:text-white transition-colors">Products</a>
            <a href="#bundles" className="text-slate-300 hover:text-white transition-colors">Bundles</a>
            <a href="#about" className="text-slate-300 hover:text-white transition-colors">About</a>
            <Button variant="outline" className="border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-slate-900">
              Contact
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-teal-500/20 text-teal-400 border-teal-400/30">
              🚀 Now Available Globally
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Build Your <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">AI-Powered</span> Business in Days, Not Months
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Practical courses, templates, and tools to launch your empire. Join thousands of entrepreneurs who've transformed their businesses with our proven systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white px-8 py-3">
                <Play className="w-5 h-5 mr-2" />
                Explore Courses
              </Button>
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-3">
                <Download className="w-5 h-5 mr-2" />
                Free Resources
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Infinity Empire */}
      <section className="py-16 px-4 bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Why Infinity Empire?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">No-Fluff, Action-Only</h3>
              <p className="text-slate-400">Skip the theory. Get straight to what works.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Tools & Templates Included</h3>
              <p className="text-slate-400">Everything you need to implement immediately.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Step-by-Step Workflows</h3>
              <p className="text-slate-400">Follow our proven automation systems.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Community</h3>
              <p className="text-slate-400">Join entrepreneurs from around the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-4">Featured Products</h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Hand-picked tools and courses to accelerate your business growth
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="bg-slate-800/50 border-slate-700 hover:border-teal-500/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                      {product.category}
                    </Badge>
                    <Badge className="bg-teal-500/20 text-teal-400 border-teal-400/30">
                      {product.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-white group-hover:text-teal-400 transition-colors">
                    {product.title}
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-slate-300">
                          <CheckCircle className="w-4 h-4 text-teal-400 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-white">{product.price}</span>
                        <span className="text-sm text-slate-500 line-through ml-2">{product.originalPrice}</span>
                      </div>
                      <Button className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700">
                        Get Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles */}
      <section id="bundles" className="py-20 px-4 bg-slate-800/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-4">Special Bundles</h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Save big with our carefully curated product bundles
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {bundles.map((bundle) => (
              <Card key={bundle.id} className="bg-gradient-to-br from-slate-800 to-slate-900 border-teal-500/30 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    {bundle.savings}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-white text-xl">{bundle.title}</CardTitle>
                  <CardDescription className="text-slate-400">
                    {bundle.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {bundle.products.map((product, index) => (
                        <div key={index} className="flex items-center text-sm text-slate-300">
                          <CheckCircle className="w-4 h-4 text-teal-400 mr-2" />
                          {product}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                      <div>
                        <span className="text-3xl font-bold text-white">{bundle.price}</span>
                        <span className="text-lg text-slate-500 line-through ml-2">{bundle.originalPrice}</span>
                      </div>
                      <Button size="lg" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700">
                        Get Bundle
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300 mb-4">"{testimonial.content}"</p>
                  <div>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-teal-600 to-blue-700">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Build Your Empire?</h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Join thousands of entrepreneurs who've transformed their businesses with our proven systems.
          </p>
          <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-3">
            Start Your Journey Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Infinity Empire</span>
              </div>
              <p className="text-slate-400">
                Empowering entrepreneurs worldwide to build AI-powered businesses.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Products</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Courses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">E-Books</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bundles</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refunds</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Infinity Empire. All rights reserved. Built for global entrepreneurs.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

