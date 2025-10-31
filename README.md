

<div id="readme-top" align="center">

  <h1>Student Portal</h1>
  
  <p>A student record management system that allows administrators to efficiently manage student data with full CRUD operations.</p>
  
</div>

<br />


<!-- Table of Contents -->
# :notebook_with_decorative_cover: Table of Contents <!-- omit in toc -->

- [:star2: About the Project](#star2-about-the-project)
  - [:camera: Screenshots](#camera-screenshots)
  - [:space\_invader: Tech Stack](#space_invader-tech-stack)
  - [:dart: Features](#dart-features)
- [:toolbox: Getting Started](#toolbox-getting-started)
  - [:bangbang: Prerequisites](#bangbang-prerequisites)
  - [:key: Environment Variables](#key-environment-variables)
  - [:gear: Installation](#gear-installation)
  - [:running: Run Locally](#running-run-locally)
- [:compass: Roadmap](#compass-roadmap)
- [:wave: Contributing](#wave-contributing)
- [:grey\_question: FAQ](#grey_question-faq)
- [:warning: License](#warning-license)
- [:gem: Acknowledgements](#gem-acknowledgements)


<!-- About the Project -->
## :star2: About the Project
Student Portal is a web-based record management system designed to simplify student data handling. It provides administrators with a centralized interface to view, search, add, edit, and manage student records — including details like name, roll number, marks, and department. The intuitive dashboard displays all records in a tabular format with built-in search functionality for quick access. Admins can easily add new entries via the /add page or update existing records through the /edit page. With a responsive interface built using React, Vite, Bootstrap, and Spring Boot connected to MongoDB, the portal ensures smooth performance and efficient data management.

<!-- Screenshots -->
### :camera: Screenshots

<div align="center" style="margin-bottom: 80px;">
  <div style="margin-bottom: 40px;">
    <h3>Home Page</h3>
    <img src="./screenshots/home_page.png" alt="Home Page" width="80%" />
  </div>
</div>
<div align="center" style="margin-bottom: 80px;">
  <div style="margin-bottom: 40px;">
    <h3>Insert Page</h3>
    <img src="./screenshots/insert_page.png" alt="Insert Page" width="80%" />
  </div>
</div>



<!-- TechStack -->
### :space_invader: Tech Stack

* [![React][React.js]][React-url]
* [![Vite][Vite.js]][Vite-url]
* [![Bootstrap][Bootstrap.com]][Bootstrap-url]
* [![CSS3][CSS.com]][CSS-url]
* [![Java][Java.com]][Java-url]
* [![Spring Boot][SpringBoot.io]][SpringBoot-url]
* [![MongoDB][MongoDB.com]][MongoDB-url]


<!-- Features -->
### :dart: Features

- 📋 Displays all student records in a responsive table view.
- 🔍 Search functionality to quickly find specific students by name or roll number.
- ➕ Add new student records through an easy-to-use form.
- ✏️ Edit existing student details directly from the table.
- ❌ Delete records instantly with confirmation.
- 🧭 Smooth page navigation between home, add, and edit routes.
- ⚙️ Backend-powered CRUD operations using REST APIs.
- 💾 MongoDB integration for reliable data persistence.
- 🎨 Clean and responsive UI built with Bootstrap and custom CSS.


<!-- Getting Started -->
## 	:toolbox: Getting Started

<!-- Prerequisites -->
### :bangbang: Prerequisites

- Node.js
- Git
- Java JDK 17+
- Maven
- MongoDB (MongoDB Compass preferred)


<!-- Env Variables -->
### :key: Environment Variables

To run this project, you will need to add the following environment variables to your `./backend/src/main/resources/application.properties` file

```env
spring.data.mongodb.uri=mongodb://localhost:27017/<db_name>
server.port=8080
```

<!-- Installation -->
### :gear: Installation

1. Clone the repo
```bash
  git clone <repo_link>
```

2. Install packages for frontend
```bash
  cd frontend
  npm install
```

<!-- Run Locally -->
### :running: Run Locally

1. **Frontend:** Navigate to the project's frontend directory and start the Vite development server
```bash
  cd frontend
  npm run dev
```

2. **Backend:** Open another terminal and navigate to the project's backend directory (which is the root directory itself) and start the Spring Boot server
```bash
  mvn spring-boot:run
```

3. Open your browser and go to `http://localhost:5173` to access the application.


<!-- ROADMAP -->
## :compass: Roadmap

- [x] Add search functionality to filter student records
- [ ] Design responsive UI for home, add, and edit pages
- [ ] Add pagination and sorting to the table
- [ ] Implement form validation and error handling
- [ ] Introduce authentication for admin access
- [ ] Add export options (Excel / PDF)
- [ ] Deploy to cloud (Render / AWS / Vercel)
- [ ] Integrate dashboard analytics for performance insights



<!-- CONTRIBUTING -->
## :wave: Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


<!-- FAQ -->
## :grey_question: FAQ

<details>
  <summary>What is the Student Portal?</summary>

  Student Portal is a web-based system that helps administrators manage student records efficiently. It allows adding, editing, deleting, and viewing student data all in one place.
</details>

<details>
  <summary>Who can access this portal?</summary>

  Currently, it is designed for administrators who are responsible for managing student details. Future versions may include role-based access for students and faculty.
</details>

<details>
  <summary>Can I search for students by department?</summary>

  The search functionality supports keyword matching for name, roll number, and department fields — making it easy to find any record instantly.
</details>

<details>
  <summary>Where is the data stored?</summary>

  All student data is stored securely in a MongoDB database connected through the Spring Boot backend.
</details>

<details>
  <summary>Will the portal work after deployment?</summary>

  Yes! Once deployed with both frontend and backend servers running, all CRUD operations and search features will function seamlessly online.
</details>



<!-- License -->
## :warning: License

Distributed under the no License.


<!-- Acknowledgments -->
## :gem: Acknowledgements

 - [Bootstrap Documentation](https://getbootstrap.com/)
 - [Vite](https://vitejs.dev/) for setting up react
 - [ChatGPT](https://chat.openai.com/)
 - [Awesome README](https://github.com/matiassingers/awesome-readme)
 - [Emoji Cheat Sheet](https://github.com/ikatyang/emoji-cheat-sheet/blob/master/README.md#travel--places)


<p align="right">(<a href="#readme-top">back to top</a>)</p>



[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/

[Vite.js]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E
[Vite-url]: https://vitejs.dev/

[Bootstrap.com]: https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white
[Bootstrap-url]: https://getbootstrap.com/

[CSS.com]: https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
[CSS-url]: https://developer.mozilla.org/en-US/docs/Web/CSS

[SpringBoot.io]: https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white
[SpringBoot-url]: https://spring.io/projects/spring-boot

[MongoDB.com]: https://img.shields.io/badge/MongoDB-001E2B?style=for-the-badge&logo=mongodb&logoColor=00ED64
[MongoDB-url]: https://www.mongodb.com/

[Java.com]: https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white
[Java-url]: https://www.java.com/