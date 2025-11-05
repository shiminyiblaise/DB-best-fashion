import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import PaymentModal from "@/components/PaymentModal";
import InvoiceModal from "@/components/InvoiceModal";
import { Calendar, Clock, MapPin, Phone, Mail, Star, Scissors, Palette, Sparkles, Heart, Users, Award, Instagram, Facebook, Twitter, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState("");
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<any>(null);
  const [invoiceData, setInvoiceData] = useState<any>(null);

  const services = [
    {
      category: "Haircuts",
      items: [
        { name: "Women's Cut & Style", price: "$65-85", description: "Professional cut with styling" },
        { name: "Men's Cut & Style", price: "$45-65", description: "Modern cuts and classic styles" },
        { name: "Children's Cut", price: "$35-45", description: "Fun and age-appropriate styles" },
        { name: "Senior Cut", price: "$40-55", description: "Comfortable styling for mature clients" }
      ]
    },
    {
      category: "Hair Coloring",
      items: [
        { name: "Full Color", price: "$120-180", description: "Complete color transformation" },
        { name: "Highlights/Lowlights", price: "$140-200", description: "Dimensional color techniques" },
        { name: "Root Touch-up", price: "$80-120", description: "Maintain your color" },
        { name: "Color Correction", price: "$200-350", description: "Fix previous color issues" }
      ]
    },
    {
      category: "Styling",
      items: [
        { name: "Blowout & Style", price: "$45-65", description: "Professional styling" },
        { name: "Special Event Styling", price: "$85-120", description: "Updos and formal styles" },
        { name: "Bridal Styling", price: "$150-250", description: "Wedding day perfection" },
        { name: "Texture Styling", price: "$55-75", description: "Curls, waves, and texture" }
      ]
    },
    {
      category: "Hair Treatments",
      items: [
        { name: "Deep Conditioning", price: "$35-55", description: "Intensive moisture treatment" },
        { name: "Keratin Treatment", price: "$250-350", description: "Smoothing and strengthening" },
        { name: "Scalp Treatment", price: "$45-65", description: "Healthy scalp therapy" },
        { name: "Protein Treatment", price: "$40-60", description: "Strengthen damaged hair" }
      ]
    },
    {
      category: "Extensions",
      items: [
        { name: "Tape-in Extensions", price: "$300-500", description: "Semi-permanent length and volume" },
        { name: "Clip-in Extensions", price: "$150-250", description: "Temporary styling option" },
        { name: "Fusion Extensions", price: "$400-700", description: "Long-lasting natural look" },
        { name: "Extension Maintenance", price: "$80-120", description: "Keep extensions looking fresh" }
      ]
    },
    {
      category: "Specialty Services",
      items: [
        { name: "Hair Consultation", price: "$25", description: "Professional style advice" },
        { name: "Makeup Application", price: "$65-95", description: "Complete makeup service" },
        { name: "Eyebrow Shaping", price: "$35-45", description: "Perfect brow design" },
        { name: "Lash Extensions", price: "$120-180", description: "Beautiful lash enhancement" }
      ]
    }
  ];

  const staff = [
    {
      name: "Sarah Johnson",
      title: "Master Stylist & Owner",
      experience: "15+ years",
      specialties: ["Color Correction", "Bridal Styling", "Extensions"],
      image: "./images/salon_staff_1.jpeg"
    },
    {
      name: "Maria Rodriguez",
      title: "Senior Colorist",
      experience: "12+ years",
      specialties: ["Highlights", "Balayage", "Fashion Colors"],
      image: "./images/salon_staff_2.jpeg"
    },
    {
      name: "Alex Chen",
      title: "Creative Stylist",
      experience: "8+ years",
      specialties: ["Men's Cuts", "Texture Styling", "Trendy Cuts"],
      image: "./images/salon_staff_3.jpeg"
    }
  ];

  const testimonials = [
    {
      name: "Emily Watson",
      rating: 5,
      text: "Absolutely love my new color! Sarah is a true artist. The salon has such a vibrant, welcoming atmosphere.",
      service: "Full Color & Cut"
    },
    {
      name: "Michael Brown",
      rating: 5,
      text: "Alex gave me the best haircut I've ever had. Professional service and great attention to detail.",
      service: "Men's Cut & Style"
    },
    {
      name: "Jessica Lee",
      rating: 5,
      text: "Maria's highlights are perfection! The whole team is so talented and friendly. Highly recommend!",
      service: "Highlights"
    },
    {
      name: "David Miller",
      rating: 5,
      text: "Great experience for my daughter's first haircut. They made her feel so comfortable and special.",
      service: "Children's Cut"
    }
  ];

  const galleryImages = {
    women: [
      { src: "./images/women_hairstyles_1.jpeg", alt: "Professional Women's Bob Cut" },
      { src: "./images/women_hairstyles_2.jpeg", alt: "Modern Shag Haircut" },
      { src: "./images/women_hairstyles_3.jpeg", alt: "Trendy Women's Styles" }
    ],
    men: [
      { src: "./images/men_hairstyles_1.jpeg", alt: "Men's Haircut Styles" },
      { src: "./images/men_hairstyles_2.webp", alt: "Textured Crop Cut" },
      { src: "./images/men_hairstyles_3.jpeg", alt: "Business Professional Cut" },
      { src: "./images/men_hairstyles_4.jpeg", alt: "Classic Business Style" }
    ],
    children: [
      { src: "./images/children_hairstyles_1.jpeg", alt: "School Hairstyles for Teens" },
      { src: "./images/children_hairstyles_2.jpeg", alt: "Fun Kids Hairstyles" },
      { src: "./images/children_hairstyles_3.jpeg", alt: "Cute Girls Haircuts" }
    ]
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking submission
    console.log("Booking submitted:", bookingForm);

    // Find the selected service price
    const selectedServiceData = services
      .flatMap(category => category.items)
      .find(item => item.name === bookingForm.service);

    const bookingData = {
      ...bookingForm,
      price: selectedServiceData?.price || "$0"
    };

    setCurrentBooking(bookingData);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (paymentData: any) => {
    setInvoiceData(paymentData);
    setShowPaymentModal(false);
    setShowInvoiceModal(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50 dark:bg-gray-900/90">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Daisy Fashion
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Hair Salon & Beauty Studio</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }}>Home</a>
              <a href="#services" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }}>Services</a>
              <a href="#gallery" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400" onClick={(e) => { e.preventDefault(); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }); }}>Gallery</a>
              <a href="#staff" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400" onClick={(e) => { e.preventDefault(); document.getElementById('staff')?.scrollIntoView({ behavior: 'smooth' }); }}>Our Team</a>
              <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>About</a>
              <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a>
              <a href="/admin/login" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300 dark:hover:text-purple-400">Admin</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                <Bell className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <ThemeToggle />
              <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  Book Now
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Book Your Appointment</DialogTitle>
                  <DialogDescription>
                    Schedule your visit to Daisy Fashion salon
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="service">Service</Label>
                    <Select onValueChange={(value) => setBookingForm({...bookingForm, service: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((category) =>
                          category.items.map((item) => (
                            <SelectItem key={item.name} value={item.name}>
                              {item.name} - {item.price}
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Preferred Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred Time</Label>
                      <Select onValueChange={(value) => setBookingForm({...bookingForm, time: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                          <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                          <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                          <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                          <SelectItem value="1:00 PM">1:00 PM</SelectItem>
                          <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                          <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                          <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                          <SelectItem value="5:00 PM">5:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Special Requests</Label>
                    <Textarea
                      id="message"
                      value={bookingForm.message}
                      onChange={(e) => setBookingForm({...bookingForm, message: e.target.value})}
                      placeholder="Any special requests or notes..."
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                    Submit Request
                  </Button>
                </form>
              </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  Premium Hair Salon
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 bg-clip-text text-transparent">
                    Daisy Fashion
                  </span>
                  <br />
                  <span className="text-gray-800">Hair Salon</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed dark:text-gray-300">
                  Transform your look with our expert stylists. Specializing in cuts, colors, and styling for men, women, children, and adults of all ages.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                      <Calendar className="w-5 h-5 mr-2" />
                      Book Appointment
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Book Your Appointment</DialogTitle>
                      <DialogDescription>
                        Schedule your visit to Daisy Fashion salon
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="hero-name">Full Name</Label>
                        <Input
                          id="hero-name"
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="hero-email">Email</Label>
                        <Input
                          id="hero-email"
                          type="email"
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="hero-phone">Phone</Label>
                        <Input
                          id="hero-phone"
                          value={bookingForm.phone}
                          onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="hero-service">Service</Label>
                        <Select onValueChange={(value) => setBookingForm({...bookingForm, service: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((category) =>
                              category.items.map((item) => (
                                <SelectItem key={item.name} value={item.name}>
                                  {item.name} - {item.price}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="hero-date">Preferred Date</Label>
                          <Input
                            id="hero-date"
                            type="date"
                            value={bookingForm.date}
                            onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="hero-time">Preferred Time</Label>
                          <Select onValueChange={(value) => setBookingForm({...bookingForm, time: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                              <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                              <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                              <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                              <SelectItem value="1:00 PM">1:00 PM</SelectItem>
                              <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                              <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                              <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                              <SelectItem value="5:00 PM">5:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="hero-message">Special Requests</Label>
                        <Textarea
                          id="hero-message"
                          value={bookingForm.message}
                          onChange={(e) => setBookingForm({...bookingForm, message: e.target.value})}
                          placeholder="Any special requests or notes..."
                        />
                      </div>
                      <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                        Submit Request
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </div>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">15+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-600 dark:text-pink-400">500+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">50+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Services</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="./images/salon_interior_1.jpeg"
                  alt="Daisy Fashion Salon Interior"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent"></div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Our Services
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Professional Hair Services
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From classic cuts to bold transformations, we offer comprehensive hair services for every age and style preference.
            </p>
          </div>

          <Tabs defaultValue="Haircuts" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
              {services.map((category) => (
                <TabsTrigger key={category.category} value={category.category} className="text-xs lg:text-sm">
                  {category.category}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {services.map((category) => (
              <TabsContent key={category.category} value={category.category}>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.items.map((service) => (
                    <Card key={service.name} className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-500">
                      <CardHeader>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <CardDescription className="text-2xl font-bold text-purple-600">
                          {service.price}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{service.description}</p>
                        <Button 
                          className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600"
                          onClick={() => setSelectedService(service.name)}
                        >
                          Book This Service
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Our Work
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Style Gallery
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our latest creations and get inspired for your next transformation.
            </p>
          </div>

          <Tabs defaultValue="women" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="women">Women's Styles</TabsTrigger>
              <TabsTrigger value="men">Men's Styles</TabsTrigger>
              <TabsTrigger value="children">Children's Styles</TabsTrigger>
            </TabsList>
            
            {Object.entries(galleryImages).map(([category, images]) => (
              <TabsContent key={category} value={category}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {images.map((image, index) => (
                    <div key={index} className="relative group overflow-hidden rounded-xl shadow-lg">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 text-white">
                          <p className="font-semibold">{image.alt}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Staff Section */}
      <section id="staff" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Our Team
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Expert Stylists
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet our talented team of professional stylists dedicated to making you look and feel amazing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staff.map((member) => (
              <Card key={member.name} className="text-center hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="relative mx-auto mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-purple-200"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-purple-600 font-semibold">
                    {member.title}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {member.experience}
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Testimonials
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                What Our Clients Say
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients about their Daisy Fashion experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription className="text-purple-600">
                    {testimonial.service}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                About Daisy Fashion
              </Badge>
              <h2 className="text-4xl font-bold">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Your Beauty Destination
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                For over 15 years, Daisy Fashion has been the premier destination for exceptional hair care and styling. 
                Our vibrant salon combines cutting-edge techniques with personalized service to create stunning results 
                for clients of all ages.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that great hair is the foundation of confidence. Our expert team stays current with the latest 
                trends and techniques, ensuring you always leave looking and feeling your absolute best.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-600">500+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center p-4 bg-pink-50 rounded-lg">
                  <Award className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-pink-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="./images/salon_interior_2.jpeg"
                alt="Daisy Fashion Salon Interior"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairstyle Recommendation Tool */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Style Finder
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Find Your Perfect Style
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Not sure what style suits you? Use our recommendation tool to discover the perfect look for your face shape and lifestyle.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Style Recommendation Quiz</CardTitle>
              <CardDescription>
                Answer a few questions to get personalized style suggestions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Face Shape</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your face shape" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="oval">Oval</SelectItem>
                    <SelectItem value="round">Round</SelectItem>
                    <SelectItem value="square">Square</SelectItem>
                    <SelectItem value="heart">Heart</SelectItem>
                    <SelectItem value="diamond">Diamond</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Hair Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your hair type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="straight">Straight</SelectItem>
                    <SelectItem value="wavy">Wavy</SelectItem>
                    <SelectItem value="curly">Curly</SelectItem>
                    <SelectItem value="coily">Coily</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Lifestyle</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your lifestyle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low-maintenance">Low Maintenance</SelectItem>
                    <SelectItem value="moderate">Moderate Styling</SelectItem>
                    <SelectItem value="high-maintenance">High Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                Get My Recommendations
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Product Shop Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Hair Care Products
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Professional Products
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take your salon experience home with our curated selection of professional hair care products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Hydrating Shampoo", price: "$28", category: "Shampoo" },
              { name: "Color Protect Conditioner", price: "$32", category: "Conditioner" },
              { name: "Heat Protection Spray", price: "$24", category: "Styling" },
              { name: "Hair Mask Treatment", price: "$45", category: "Treatment" }
            ].map((product) => (
              <Card key={product.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-4 flex items-center justify-center">
                    <Palette className="w-16 h-16 text-purple-400" />
                  </div>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription>{product.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-600">{product.price}</span>
                    <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold mb-4">Stay in Style</h2>
            <p className="text-xl mb-8 opacity-90">
              Subscribe to our newsletter for the latest trends, tips, and exclusive offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                required
              />
              <Button type="submit" className="bg-white text-purple-600 hover:bg-gray-100">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-4">
              Contact Us
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Visit Our Salon
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready for your transformation? Contact us today to schedule your appointment or learn more about our services.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <MapPin className="w-8 h-8 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-gray-600">
                    123 Fashion Street<br />
                    Beauty District<br />
                    City, State 12345
                  </p>
                </Card>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <Phone className="w-8 h-8 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-gray-600">
                    (555) 123-HAIR<br />
                    (555) 123-4247
                  </p>
                </Card>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <Mail className="w-8 h-8 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-gray-600">
                    info@daisyfashion.com<br />
                    bookings@daisyfashion.com
                  </p>
                </Card>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                  <Clock className="w-8 h-8 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Hours</h3>
                  <p className="text-gray-600 text-sm">
                    Mon-Fri: 9AM-7PM<br />
                    Sat: 8AM-6PM<br />
                    Sun: 10AM-5PM
                  </p>
                </Card>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                <div className="flex justify-center space-x-4">
                  <Button size="sm" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                    <Instagram className="w-4 h-4 mr-2" />
                    Instagram
                  </Button>
                  <Button size="sm" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                    <Facebook className="w-4 h-4 mr-2" />
                    Facebook
                  </Button>
                  <Button size="sm" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                    <Twitter className="w-4 h-4 mr-2" />
                    Twitter
                  </Button>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="./images/salon_interior_3.webp"
                alt="Daisy Fashion Salon"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Daisy Fashion</h3>
                  <p className="text-sm text-gray-400">Hair Salon & Beauty Studio</p>
                </div>
              </div>
              <p className="text-gray-400">
                Your premier destination for exceptional hair care and styling services.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Haircuts & Styling</li>
                <li>Hair Coloring</li>
                <li>Hair Treatments</li>
                <li>Extensions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-white transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }}>Home</a></li>
                <li><a href="#services" className="hover:text-white transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }}>Services</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }); }}>Gallery</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>123 Fashion Street</li>
                <li>City, State 12345</li>
                <li>(555) 123-HAIR</li>
                <li>info@daisyfashion.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Daisy Fashion Hair Salon. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      {currentBooking && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          bookingDetails={currentBooking}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Invoice Modal */}
      {invoiceData && currentBooking && (
        <InvoiceModal
          isOpen={showInvoiceModal}
          onClose={() => {
            setShowInvoiceModal(false);
            setCurrentBooking(null);
            setInvoiceData(null);
          }}
          invoiceData={invoiceData}
          bookingDetails={currentBooking}
        />
      )}
    </div>
  );
};

export default Index;