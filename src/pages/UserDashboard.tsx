import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Bell,
  History,
  Calendar,
  Star,
  User,
  Settings,
  LogOut,
  Edit,
  MessageSquare,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showEditBooking, setShowEditBooking] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  // Mock user data - in a real app, this would come from authentication
  const user = {
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 234 567 8900"
  };

  // Mock bookings data
  const bookings = [
    {
      id: "BK-001",
      service: "Women's Cut & Style",
      date: "2024-01-20",
      time: "2:00 PM",
      status: "confirmed",
      price: "$75",
      stylist: "Sarah Johnson"
    },
    {
      id: "BK-002",
      service: "Highlights",
      date: "2024-01-15",
      time: "10:00 AM",
      status: "completed",
      price: "$140",
      stylist: "Maria Rodriguez"
    }
  ];

  // Mock notifications
  const notifications = [
    {
      id: 1,
      type: "booking",
      title: "Booking Confirmed",
      message: "Your appointment for Women's Cut & Style on Jan 20 has been confirmed.",
      time: "2 hours ago",
      read: false
    },
    {
      id: 2,
      type: "reminder",
      title: "Appointment Reminder",
      message: "You have an appointment tomorrow at 2:00 PM.",
      time: "1 day ago",
      read: true
    },
    {
      id: 3,
      type: "promotion",
      title: "Special Offer",
      message: "Get 20% off on your next hair treatment!",
      time: "3 days ago",
      read: true
    }
  ];

  // Mock history
  const history = [
    {
      id: "BK-002",
      service: "Highlights",
      date: "2024-01-15",
      stylist: "Maria Rodriguez",
      rating: 5,
      review: "Amazing work! Highly recommend."
    },
    {
      id: "BK-003",
      service: "Deep Conditioning",
      date: "2024-01-01",
      stylist: "Sarah Johnson",
      rating: 4,
      review: "Great service, my hair feels amazing."
    }
  ];

  const handleEditBooking = (booking: any) => {
    setSelectedBooking(booking);
    setShowEditBooking(true);
  };

  const handleLogout = () => {
    // In a real app, clear user session
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Dashboard</h1>
              <Badge variant="secondary">Welcome back, {user.name.split(' ')[0]}</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {bookings.filter(b => b.status === 'confirmed').length}
                  </div>
                  <p className="text-xs text-muted-foreground">Next: Jan 20, 2:00 PM</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$215</div>
                  <p className="text-xs text-muted-foreground">Across all services</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Unread Notifications</CardTitle>
                  <Bell className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {notifications.filter(n => !n.read).length}
                  </div>
                  <p className="text-xs text-muted-foreground">Check your messages</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>Your next scheduled services</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookings.filter(b => b.status === 'confirmed').map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{booking.service}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {booking.date} at {booking.time}
                          </p>
                          <p className="text-sm text-gray-500">with {booking.stylist}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="default">Confirmed</Badge>
                          <Button size="sm" variant="outline" onClick={() => handleEditBooking(booking)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Notifications</CardTitle>
                  <CardDescription>Your latest updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {notifications.slice(0, 3).map((notification) => (
                      <div key={notification.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <Bell className={`w-4 h-4 mt-0.5 ${!notification.read ? 'text-blue-500' : 'text-gray-400'}`} />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{notification.message}</p>
                          <p className="text-xs text-gray-500">{notification.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Bookings</CardTitle>
                <CardDescription>Manage your appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div>
                          <p className="font-medium">{booking.service}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {booking.date} at {booking.time}
                          </p>
                          <p className="text-sm text-gray-500">with {booking.stylist}</p>
                          <p className="text-sm font-semibold text-purple-600">{booking.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={
                          booking.status === "confirmed" ? "default" :
                          booking.status === "completed" ? "secondary" : "destructive"
                        }>
                          {booking.status}
                        </Badge>
                        {booking.status === "confirmed" && (
                          <Button size="sm" variant="outline" onClick={() => handleEditBooking(booking)}>
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>All your notifications and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div key={notification.id} className={`flex items-start space-x-3 p-4 border rounded-lg ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
                      <Bell className={`w-5 h-5 mt-0.5 ${!notification.read ? 'text-blue-500' : 'text-gray-400'}`} />
                      <div className="flex-1">
                        <p className="font-medium">{notification.title}</p>
                        <p className="text-gray-600 dark:text-gray-400">{notification.message}</p>
                        <p className="text-xs text-gray-500">{notification.time}</p>
                      </div>
                      {!notification.read && (
                        <Button size="sm" variant="outline">Mark Read</Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Service History</CardTitle>
                <CardDescription>Your past appointments and services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {history.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{item.service}</span>
                          <Badge variant="outline">{item.date}</Badge>
                        </div>
                        <div className="flex">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        with {item.stylist}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300 italic">
                        "{item.review}"
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Write a Review</CardTitle>
                <CardDescription>Share your experience with our services</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="service">Service</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cut">Women's Cut & Style</SelectItem>
                        <SelectItem value="color">Hair Coloring</SelectItem>
                        <SelectItem value="treatment">Hair Treatment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Rating</Label>
                    <div className="flex space-x-1 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="text-yellow-400 hover:text-yellow-500"
                        >
                          <Star className="w-6 h-6" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="review">Your Review</Label>
                    <Textarea
                      id="review"
                      placeholder="Tell us about your experience..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Submit Review
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Booking Dialog */}
      <Dialog open={showEditBooking} onOpenChange={setShowEditBooking}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Booking</DialogTitle>
            <DialogDescription>
              Modify your appointment details
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div>
                <Label>Service</Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedBooking.service}</p>
              </div>

              <div>
                <Label htmlFor="edit-date">New Date</Label>
                <Input
                  id="edit-date"
                  type="date"
                  defaultValue={selectedBooking.date}
                />
              </div>

              <div>
                <Label htmlFor="edit-time">New Time</Label>
                <Select defaultValue={selectedBooking.time}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                    <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                    <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                    <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                    <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                    <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setShowEditBooking(false)}>
                  Cancel
                </Button>
                <Button>Update Booking</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserDashboard;