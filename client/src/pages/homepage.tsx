import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Users, BookOpen, Star, Phone, Mail, Calendar, MapPin } from "lucide-react";
import { useState } from "react";
import { ChatbotWidget } from "@/components/chatbot-widget";
import { Link } from "wouter";

export default function Homepage() {
  // Removed local chatbot state; handled by TopNavigation

  const programs = [
    {
      id: "kindergarten",
      name: "Kindergarten Program",
      grade: "K",
      description: "Foundation learning for ages 5-6 focusing on literacy, numeracy, and social skills",
      tuition: "₹75,000/year",
      features: ["Small class sizes", "Play-based learning", "Experienced teachers"]
    },
    {
      id: "elementary", 
      name: "Elementary Program",
      grade: "1-5",
      description: "Comprehensive education with STEM focus and arts integration",
      tuition: "₹85,000/year",
      features: ["STEM curriculum", "Arts integration", "Advanced learning"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <main className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="mb-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Welcome to <span className="text-primary">Greenwood Elementary Academy</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              A premier elementary school dedicated to nurturing young minds through innovative learning approaches and character development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg"
                data-testid="button-apply-now"
                onClick={() => {
                  // Open chatbot and trigger admission form
                  if (window && window.dispatchEvent) {
                    window.dispatchEvent(new CustomEvent('open-chatbot-admission'));
                  }
                }}
              >
                <GraduationCap className="mr-2 h-5 w-5" />
                Apply Now
              </Button>
              <Button variant="outline" size="lg" className="text-lg" data-testid="button-schedule-tour">
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Tour
              </Button>
            </div>
          </div>
        </section>

        {/* Key Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-sm text-muted-foreground">Years of Excellence</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">200+</div>
            <div className="text-sm text-muted-foreground">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">15:1</div>
            <div className="text-sm text-muted-foreground">Student-Teacher Ratio</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Parent Satisfaction</div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive educational programs designed to foster academic excellence and personal growth.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {programs.map((program) => (
              <Card key={program.id} className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{program.name}</CardTitle>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      Grade {program.grade}
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold text-primary">{program.tuition}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{program.description}</p>
                  <div className="space-y-2">
                    {program.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <Star className="h-4 w-4 text-accent mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline" data-testid={`button-learn-more-${program.id}`}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Greenwood Academy?</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Academic Excellence</h3>
              <p className="text-muted-foreground">Innovative curriculum combining STEM education with arts integration for well-rounded development.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Small Class Sizes</h3>
              <p className="text-muted-foreground">Personalized attention with our 15:1 student-teacher ratio ensuring every child thrives.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Experienced Faculty</h3>
              <p className="text-muted-foreground">Dedicated teachers with advanced degrees and years of experience in elementary education.</p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Get in Touch</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <div className="font-medium">Address</div>
                      <div className="text-muted-foreground">123 Education Lane, Springfield, ST 12345</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <div className="font-medium">Phone</div>
                      <div className="text-muted-foreground">(555) 123-4567</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <div className="font-medium">Email</div>
                      <div className="text-muted-foreground">admissions@greenwood-academy.edu</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <div className="font-medium">Office Hours</div>
                      <div className="text-muted-foreground">Mon-Fri: 8:00 AM - 4:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
                <Link href="/contact">
                  <Button data-testid="button-contact-us">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Us
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-chatbot"));
                  }}
                  data-testid="button-chat-help"
                >
                  Ask Our AI Assistant
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <BottomNavigation />
      
      {/* Chatbot Widget removed from homepage; now only appears via TopNavigation */}
    </div>
  );
}