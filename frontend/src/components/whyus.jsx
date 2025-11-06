import React from "react";
import { MessageCircle, Lock, Users, Video } from "lucide-react"; // Lucid icons

const WhyUs = () => {
  const features = [
    {
      icon: <MessageCircle className="h-12 w-12 text-indigo-600" />,
      title: "Real-Time Messaging",
      description: "Send messages instantly — no delays, no glitches.",
    },
    {
      icon: <Lock className="h-12 w-12 text-indigo-600" />,
      title: "Secure & Private",
      description: "Your conversations stay private with end-to-end encryption.",
    },
    {
      icon: <Users className="h-12 w-12 text-indigo-600" />,
      title: "Group Collaboration",
      description: "Create group chats for teams, projects, or friends.",
    },
    {
      icon: <Video className="h-12 w-12 text-indigo-600" />,
      title: "Multimedia Sharing",
      description: "Share images, videos, and files effortlessly.",
    },
  ];

  return (
    <div className="py-20 bg-gray-50 w-[90%] max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
      <p className="text-lg text-gray-600 mb-12">
        Connecting teams and friends seamlessly, securely, and instantly.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center space-y-4 hover:scale-105 transition-transform"
          >
            {feature.icon}
            <h3 className="text-xl font-semibold">{feature.title}</h3>
            <p className="text-gray-500 text-center">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyUs;
