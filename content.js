/* ============================================================
   ALL YOUR INFORMATION IS IN THIS FILE.
   Change the words between the quotes, save, and the site changes.

   Rules:
   - Keep the quotes "..." and the comma , at the end of each line.
   - To add something, copy a whole block { ... }, and change the text.
   - To remove something, delete its whole block, from { to },
   ============================================================ */

const CONTENT = {

  firstName: "Melad",
  lastName: "Mustafabadran",
  title: "Junior software developer",
  location: "Based in Istanbul",
  photo: "images/melad.webp",

  email: "meladrbbadran@gmail.com",
  github: "https://github.com/MELADRM",
  linkedin: "https://www.linkedin.com/in/meladmustafabadran/",


  /* ---------- ABOUT: each line is one paragraph ---------- */
  about: [
    "I like building the part of an app people don’t see: the API, the database and the deployment. I also work with computer vision, and I’m now learning about LLMs and RAG.",
    "I start with a small version that works, then build it up. I speak Arabic (native) and English (B2).",
  ],


  /* ---------- EXPERIENCE: put the newest one first ---------- */
  experience: [
    {
      title: "AI Engineering Intern",
      place: "Okatan Sağlık ARGE A.Ş., Istanbul",
      dates: ["Oct 2025 – Jan 2026", "Nov – Dec 2026"],
      points: [
        "Built image classification in Python and Keras to detect skin lesions, using the HAM10000 dataset.",
        "Cleaned and prepared more than 10,000 medical images and their clinical data with Pandas and NumPy.",
        "Documented an analysis pipeline for detecting kidney cancer in CT scans.",
      ],
    },
  ],


  /* ---------- EDUCATION ---------- */
  education: [
    {
      title: "B.Sc. in Software Development",
      place: "Istanbul Aydın University, 4th year",
      dates: ["Graduating mid-2027"],
      points: [
        "GPA 3.28 / 4.00.",
        "Courses include machine learning, operating systems, data mining and business intelligence, statistical analysis and software project management.",
        "Graduation project (in progress): Smart Traffic and Parking Monitoring.",
      ],
    },
  ],


  /* ---------- PROJECTS ----------
     status:       a small label on the card, like "In progress". Delete the line when it is finished.
     picture:      the picture on the card.
     pictures:     real screenshots, shown when the project is open.
                   Example:  pictures: [["Home page", "images/my-home.png"], ["Login", "images/my-login.png"]],
     drawing:      the interactive drawings I made: "traffic", "company", "iot" or "jordan".
                   If you add pictures, they are shown instead of the drawing.
     tools:        write the names with commas. The logos appear by themselves.
     link:         the code on GitHub. Delete the line if there is none.
     demo:         a working website. Delete the line if there is none.
  */
  projects: [
    {
      title: "Smart Traffic and Parking Monitoring",
      status: "In progress",
      type: "Graduation project, 2026",
      role: "Backend and DevOps, team of four. Oct 2026 – present.",
      summary: "Finds vehicles in video and turns them into live traffic and parking information.",
      tools: "Python, FastAPI, Flask, OpenCV, YOLO, Docker, Azure",
      steps: [
        ["Read the video", "OpenCV takes the frames one by one."],
        ["Find the vehicles", "YOLO draws a box around each one."],
        ["Serve the data", "FastAPI and Flask store and send it."],
        ["Show it", "A web dashboard on Azure."],
      ],
      picture: "images/thumb-traffic.webp",
      drawing: "traffic",
    },
    {
      title: "Smart Appointment Booking",
      type: "Team project, 2026",
      role: "Team lead, team of four. Feb – Mar 2026.",
      summary: "Customers book a time, businesses manage their schedule and admins run the platform.",
      tools: "Python, Flask, Bootstrap, MySQL",
      steps: [
        ["Three kinds of user", "Each one gets their own pages."],
        ["No double bookings", "A taken time is refused."],
        ["A helpful answer", "It suggests the next free time that day."],
      ],
      picture: "images/booking-home.webp",
      pictures: [
        ["Home page", "images/booking-home.webp"],
        ["Customer", "images/booking-calendar.webp"],
        ["Business owner", "images/booking-owner.webp"],
        ["Admin", "images/booking-admin.webp"],
      ],
      link: "https://github.com/MELADRM/Smart-Appointment-System",
    },
    {
      title: "Company Management Dashboard",
      type: "Full-stack app, 2026",
      role: "Database, API and frontend. Dec 2026.",
      summary: "A company management app, from the database and REST API up to a responsive frontend.",
      tools: "Java 23, Spring Boot, Hibernate/JPA, MySQL, React",
      steps: [
        ["React", "Shows the data on phones and desktops."],
        ["Spring Boot", "Answers the page through a REST API."],
        ["Hibernate", "Turns Java objects into table rows."],
        ["MySQL", "Keeps the company’s records."],
      ],
      picture: "images/thumb-company.webp",
      drawing: "company",
    },
    {
      title: "Industrial and Smart Home IoT",
      type: "Machine learning, 2025",
      role: "Python and machine learning. Nov – Dec 2025.",
      summary: "Predictive maintenance, intrusion detection and smart city simulations.",
      tools: "Python, Scikit-learn, paho-mqtt, aiocoap",
      steps: [
        ["Sensors send readings", "Small messages over MQTT and CoAP."],
        ["Learn what is normal", "Scikit-learn studies the pattern."],
        ["Spot what is not", "Unusual readings are marked."],
      ],
      picture: "images/thumb-iot.webp",
      drawing: "iot",
    },
    {
      title: "Jordan Macroeconomic Analysis",
      type: "Data analysis, 2025",
      role: "Statistics in Python. Dec 2025.",
      summary: "How GDP growth relates to inflation, interest rates and unemployment, using linear regression.",
      tools: "Python, Pandas, Seaborn, Scikit-learn",
      steps: [
        ["Prepare the data", "Pandas loads and cleans the figures."],
        ["Compare", "Seaborn shows how pairs move together."],
        ["Fit a line", "Linear regression measures the link."],
      ],
      picture: "images/thumb-jordan.webp",
      drawing: "jordan",
    },
  ],


  /* ---------- SKILLS ----------
     Write the name and the logo appears by itself if it is in icons.js.
     If there is no logo for it, a small circle with its first letters is shown.
     These logos are ready too:
     React, PostgreSQL, MongoDB, Redis, SQLite, Kubernetes, AWS, Google Cloud,
     Linux, Bash, Django, TypeScript, Node.js, Express, Next.js, Tailwind CSS,
     Bootstrap, Hibernate, TensorFlow, Jupyter, C, C++, C#, Kotlin, PHP,
     Terraform, Jenkins, GitHub Actions, GitLab, Nginx, Grafana, Prometheus,
     RabbitMQ, Kafka, Firebase, Postman, VS Code, Figma, LangChain, Hugging
     Face, Ollama, MQTT, Celery, Pytest, Streamlit, Chart.js, Qdrant
  */
  skills: [
    { group: "Languages", items: ["Python", "Java", "JavaScript", "HTML", "CSS"] },
    { group: "Backend and DevOps", items: ["Flask", "FastAPI", "Spring Boot", "MySQL", "Docker", "Azure", "Git", "GitHub", "Jira"] },
    { group: "AI and data", items: ["PyTorch", "Keras", "Scikit-learn", "OpenCV", "YOLO", "Pandas", "NumPy", "Matplotlib", "Seaborn"] },
  ],
  learningNow: "LLMs, RAG and structured data pipelines",


  /* ---------- LAST PAGE ---------- */
  contactTitle: "Let’s work together",
};
