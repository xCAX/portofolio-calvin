/**
 * PERSONAL PORTFOLIO SETTINGS
 *
 * This file controls the content and settings of your portfolio.
 * Change the values here to update your website dynamically.
 */

const settings = {
  profile: {
    name: "Calvin Jeddy Nugraha M",
    title: "IT Spesialis & Developers",
    age: 23,
    avatar: "assets/images/ea.png",
    bio: '"Seorang pengembang web muda dengan hasrat untuk menciptakan pengalaman digital yang unik dan fungsional. Saya ahli dalam membangun website responsif dan aplikasi web modern. Dengan memiliki experience di bidang IT jaringan nirkabel dan komputer."',
    email: "calvinjedi260@gmail.com",
    location: "Indonesia",
  },
  hero: {
    welcomeText: "Hello World,",
    subtitlePrefix: "I am a",
    roles: [
      "Freelancer",
      "Web Developer",
      "IT Spesialis",
      "Mikrotik",
    ],
    description:
      "Explore my digital universe. I build things for the web and beyond.",
    ctaText: "Explore Portfolio",
    ctaLink: "#projects",
  },
  skills: {
    languages: [
      { name: "HTML", icon: "ri-html5-fill", color: "#E34F26" },
      { name: "CSS", icon: "ri-css3-fill", color: "#1572B6" },
      { name: "Javascript", icon: "ri-javascript-fill", color: "#F7DF1E" },
      { name: "PHP", icon: "devicon-php-plain", color: "#777BB4" },
      { name: "Typescript", icon: "ri-code-s-slash-fill", color: "#3178C6" },
      { name: "Kotlin", icon: "ri-android-line", color: "#7F52FF" },
      { name: "React JS", icon: "ri-reactjs-line", color: "#61DAFB" },
      { name: "Dart", icon: "ri-flutter-fill", color: "#0175C2" },
      { name: "Laravel", icon: "devicon-laravel-plain", color: "#FF2D20" },
      { name: "Golang", icon: "devicon-go-plain", color: "#00ADD8" },
      { name: "Java", icon: "devicon-java-plain", color: "#ED8B00" },
      { name: "Python", icon: "devicon-python-plain", color: "#3776AB" },
    ],
    frameworks: [
      { name: "React", icon: "ri-reactjs-line", color: "#61DAFB" },
      { name: "Laravel", icon: "devicon-laravel-plain", color: "#FF2D20" },
      { name: "Bootstrap", icon: "ri-bootstrap-fill", color: "#7952B3" },
      { name: "Flutter", icon: "ri-flutter-fill", color: "#02569B" },
    ],
    backend: [
      { name: "phpMyAdmin", icon: "ri-database-2-line", color: "#F89C0E" },
      { name: "MongoDB", icon: "devicon-mongodb-plain", color: "#47A248" },
      { name: "MySQL", icon: "devicon-mysql-plain", color: "#4479A1" },
      {
        name: "PostgreSQL",
        icon: "devicon-postgresql-plain",
        color: "#336791",
      },
      { name: "Firebase", icon: "ri-fire-line", color: "#FFCA28" },
    ],
    tools: [
      { name: "Docker", icon: "devicon-docker-plain", color: "#2496ED" },
      { name: "Nginx", icon: "devicon-nginx-original", color: "#009639" },
      { name: "Apache", icon: "devicon-apache-plain", color: "#D22128" },
      { name: "Laragon", icon: "ri-server-line", color: "#0E83CD" },
      { name: "Ngrok", icon: "ri-share-forward-line", color: "#A78BFA" },
      { name: "Vercel", icon: "ri-triangle-fill", color: "#ffffff" },
      {
        name: "DigitalOcean",
        icon: "devicon-digitalocean-plain",
        color: "#0080FF",
      },
      { name: "Jakarta Web Hosting", icon: "ri-global-line", color: "#0EA5E9" },
    ],

    others: [
      { name: "Photoshop", icon: "devicon-photoshop-plain", color: "#31A8FF" },
      { name: "CapCut", icon: "ri-scissors-cut-fill", color: "#000000" },
      { name: "Canva", icon: "ri-palette-fill", color: "#00C4CC" },
      { name: "Hikvision", icon: "ri-camera-3-fill", color: "#D71920" },
      { name: "TP-Link", icon: "ri-router-fill", color: "#00B140" },
      { name: "UniFi", icon: "ri-wifi-fill", color: "#0559C9" },
      { name: "Computer/Laptop", icon: "ri-cpu-line", color: "#6B7280" },
      { name: "MikroTik", icon: "ri-router-fill", color: "#E30613" },
    ],
  },
  projects: [
    {
      title: "AWBLE DIGITAL AGENCY",
      description:
        "A lightweight PHP framework designed for digital agencies, built for rapid development and efficiency. Includes a simple CMS to manage content quickly and easily.",
      image: "assets/images/projek-1.png",
      tags: [
        "php",
        "bootstrap",
        "mysql",
        "xampp",
        "javascript",
        "css",
        "mysql",
      ],
      link: "https://awble.com/",
    },
    {
      title: "HONDA DESCOMOTOR",
      description:
        "A website for Honda Descomotor dealership, featuring a database-driven catalog of motorcycles and an efficient system for managing sales of each unit.",
      image: "assets/images/projek-2.png",
      tags: [
        "php",
        "database phpmyadmin",
        "css",
        "laragon",
        "javascript",
        "bootstrap",
        "photshop",
      ],
      link: "https://descomotor.com",
    },

    {
      title: "LETRIS SCHOOL WEBSITE",
      description:
        "A website for LETRIS School, featuring a dynamic portal for managing courses, student information, and school activities efficiently.",
      image: "assets/images/projek-3.png",
      tags: [
        "php",
        "bootstrap",
        "mysql",
        "xampp",
        "javascript",
        "css",
        "mysql",
      ],
      link: "https://letrisschool.com",
    },
    {
      title: "FACE EMOTION DETECTION | PROGRAMMING EMOTRACK",
      description:
        "A project that detects human facial emotions based on pre-defined classes, using a detailed, time-intensive process to achieve accurate results.",
      image: "assets/images/projek-4.png",
      tags: [
        "Google Colab",
        "python",
        "mysql",
        "javascript",
        "docker",
        "kaggle",
        "html",
        "php",
      ],
      link: "",
    },
    {
      title: "MOBILE PROGRAMMING COFFEE SHOP",
      description:
        "A mobile application for a coffee shop, allowing users to browse the menu, place orders, and manage purchases seamlessly through an intuitive interface.",
      image: "assets/images/projek-5.png",
      tags: [
        "html",
        "css",
        "javascript",
        "php",
        "kotlin",
        "react js",
        "dart",
        "laravel",
        "mysql",
        "firebase",
        "bootstrap",
        "flutter",
      ],
      link: "",
    },
    {
      title: "BOMBERMAN GAME EDITION PC",
      description:
        "A PC game developed in Java Studio, inspired by the classic Bomberman, featuring interactive gameplay, multiple levels, and strategic bomb mechanics.",
      image: "assets/images/projek-6.png",
      tags: [
        "java",
        "desktop application",
        "game development",
        "mongodb",
        "firebase",
        "javastudio",
      ],
      link: "",
    },
    {
      title: "WINDOWS ACTIVITY MONITORING",
      description:
        "A desktop application that monitors user activity on Windows, tracking active applications, usage time, and system performance for better productivity management.",
      image: "assets/images/projek-7.png",
      tags: [
        "java",
        "postgresql",
        "docker",
        "maven",
        "javafx",
        "gradle",
        "windows",
      ],
      link: "",
    },
    {
      title: "COFFEE SHOP WEBSITE PROGRAMMING",
      description:
        "A responsive website for a coffee shop, allowing customers to explore the menu, place orders online, and view promotions, built with modern web technologies for smooth user experience.",
      image: "assets/images/projek-8.png",
      tags: [
        "html",
        "css",
        "javascript",
        "php",
        "laravel",
        "bootstrap",
        "mysql",
        "firebase",
        "react js",
      ],
      link: "",
    },
  ],
  social: [
    {
      name: "GitHub",
      icon: "ri-github-fill",
      link: "https://github.com/ccax",
      color: "#ffffff",
    },
    {
      name: "Instagram",
      icon: "ri-instagram-fill",
      link: "https://www.instagram.com/clvinjnm",
      color: "#E1306C",
    },
    {
      name: "LinkedIn",
      icon: "ri-linkedin-fill",
      link: "https://www.linkedin.com/calvin%20nugraha?_l=in_ID",
      color: "#0077B5",
    },
    {
      name: "Youtube",
      icon: "ri-youtube-fill",
      link: "https://www.youtube.com/@calvinnugraha6700",
      color: "#FF0000",
    },
  ],
};
