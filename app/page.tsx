"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, MapPin, Stethoscope, Video, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function HomePage() {
  const [location, setLocation] = useState("")
  const [specialty, setSpecialty] = useState("")
  const router = useRouter()

  const handleSearch = () => {
    if (location && specialty) {
      router.push(`/doctors?location=${encodeURIComponent(location)}&specialty=${encodeURIComponent(specialty)}`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="text-2xl font-bold text-blue-600">practo</div>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                  Find Doctors
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                  Video Consult
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                  Surgeries
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">NEW</span>
              <span className="text-gray-700">For Corporates</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Find & Book the best doctors near you</h1>
            <p className="text-xl text-gray-600">Book appointments with minimum wait-time & verified doctor details</p>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Location (e.g., Jp Nagar)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search doctors, clinics, hospitals, etc."
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Button onClick={handleSearch} className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white font-medium">
                Search
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Stethoscope className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Find Doctors</h3>
                  <p className="text-gray-600 text-sm">Book appointments with verified doctors</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Video className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Video Consult</h3>
                  <p className="text-gray-600 text-sm">Consult with doctors online</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Book Surgery</h3>
                  <p className="text-gray-600 text-sm">Schedule surgical procedures</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Specialties */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Popular Specialties</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "Dermatologist",
              "Gynecologist",
              "General Physician",
              "Pediatrician",
              "Orthopedist",
              "Cardiologist",
              "Dentist",
              "Psychiatrist",
              "Neurologist",
              "Ophthalmologist",
              "ENT Specialist",
              "Urologist",
            ].map((specialty) => (
              <div
                key={specialty}
                onClick={() => {
                  setSpecialty(specialty)
                  if (location) {
                    router.push(
                      `/doctors?location=${encodeURIComponent(location)}&specialty=${encodeURIComponent(specialty)}`,
                    )
                  }
                }}
                className="bg-gray-50 hover:bg-blue-50 rounded-lg p-4 text-center cursor-pointer transition-colors"
              >
                <div className="text-sm font-medium text-gray-900">{specialty}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
