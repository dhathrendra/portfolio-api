const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.get("/", (req, res) => {
  res.json({
    message: "Dhath's Portfolio API is live!",
    endpoints: ["/api/about", "/api/education", "/api/experience"],
  });
});
app.use(express.json());

const data = {
  about: `I’m Dhathrendra, but you can call me Dhath. Currently pursuing my Bachelor’s at IIT Madras, diving deep into the intersection of neuroscience, psychology, biology, and programming. I’m obsessed with how the human brain works - and how we can mirror biological intelligence in machines.\n\n On campus, I’m heavily involved with Shaastra, CFI clubs, and the Debating Society. These roles have sharpened my skills in leadership, event management, networking, and building high-energy teams that actually get work done. \n\n Outside the classroom, I’m a perpetual learner - always chasing new challenges. You’ll find me reading, hitting the gym, traveling, or just chilling with family and friends. Born and raised in Hyderabad - yes, I treat biryani like religion and can disappear for hours into music, movies, and anime. \n\n Long-term? I want to build things that sit at the crossroads of biology, tech, and real-world impact. If it’s meaningful and pushes boundaries - I’m in. Let’s connect and create something legendary.`,

  education: [
    {
      degree: "Bachelor’s of Science in Biosciences",
      institute: "Indian Institute of Technology Madras",
      years: "2025 – 2029 (Ongoing)",
    },
    {
      degree: "Bachelor’s of Science in Data Science and Applications",
      institute: "Indian Institute of Technology Madras",
      years: "2025 – 2029 (Ongoing)",
    },
  ],

  experience: [
    {
      role: "Deputy Coordinator",
      org: "Biotech Club, CFI, IIT Madras",
      date: "Nov 2025 – Present",
    },
    {
      role: "Deputy Coordinator",
      org: "Horizon – Physics and Astronomy Club, CFI, IIT Madras",
      date: "Nov 2025 – Present",
    },
    {
      role: "Deputy Coordinator",
      org: "WebOps and Blockchain Club, CFI, IIT Madras",
      date: "Nov 2025 – Present",
    },
    {
      role: "Volunteer",
      org: "Biogen, EnW, Shaastra, IIT Madras",
      date: "Nov 2025 – Present",
    },
    {
      role: "Associate",
      org: "IITM Parliamentary Debate, by Oratory Club IITM",
      date: "Oct 2025 – Present",
    },
  ],
};

app.get("/api/about", (req, res) => {
  res.json({ about: data.about });
});

app.get("/api/education", (req, res) => {
  res.status(200).json(data.education);
});

app.get("/api/experience", (req, res) => {
  res.status(200).json(data.experience);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
