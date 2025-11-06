import React from "react";
import { aboutImage } from "../assets/asset";
const About = () => {
  return (
    <div className="py-20 bg-white w-[90%] max-w-6xl mx-auto text-center space-y-12">
      {/* Heading */}
      <h2 className="text-4xl font-bold mb-6">About Us</h2>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Text */}
        <div className="md:w-1/2 space-y-6 text-left">
          <p className="text-lg text-gray-700">
            <strong>Welcome to Chatme — The Desi Chat App for Everyone!</strong>
          </p>

          <p className="text-gray-600">
            At Chatme, we believe that communication is at the heart of every relationship — whether it’s with family, friends, or colleagues. That’s why we created a platform that is not only fast and secure but also made <strong>with Indian users in mind</strong>. From vibrant cities to small towns, we want to make it easy for everyone in India to connect instantly, share freely, and collaborate seamlessly.
          </p>

          <p className="text-gray-600">
            We are a <strong>100% Indian startup</strong>, passionate about building technology that reflects our culture, values, and lifestyle. Unlike other global chat apps, we understand the way Indians communicate — the emojis, the gifs, the local languages, the inside jokes, and the need for privacy. Every feature of our app is designed to make chatting <strong>fun, safe, and intuitive</strong>, whether you’re sending messages, creating group chats, or sharing photos and videos.
          </p>

          <p className="text-gray-600">
            <strong>Why choose Chatme?</strong>
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><strong>Made for India:</strong> Our app considers the needs of Indian users, including lightweight performance for slower networks.</li>
            <li><strong>Privacy First:</strong> End-to-end encryption ensures your conversations stay private.</li>
            <li><strong>Connect Anywhere:</strong> Works seamlessly across devices and locations in India.</li>
            <li><strong>Desi Experience:</strong> Local stickers, regional language support, and culturally relevant features.</li>
          </ul>

          <p className="text-gray-600">
            Our mission is simple: to make <strong>connecting and collaborating in India easy, secure, and enjoyable</strong>. Whether you’re catching up with friends, planning a family event, or coordinating a project at work, Chatme is your reliable companion.
          </p>

          <p className="text-gray-600 font-semibold">
            We’re proud to say this is a <strong>desi app, by Indians, for Indians</strong>, and we’re committed to keeping it fast, secure, and culturally relevant. Thank you for being part of our journey — let’s chat, share, and grow together!
          </p>
        </div>

        {/* Optional Image */}
        <div className="md:w-1/2">
          <img
            src={aboutImage}
            alt="About our app"
            className="rounded-lg shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
