// Smooth scroll
document.getElementById("btnAbout").addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

// ================= SKILLS =================
const skills = [
    {
        title: "Frontend Development",
        desc: "Membangun antarmuka web menggunakan HTML, CSS, JavaScript, serta layout responsif."
    },
    {
        title: "Backend Fundamental",
        desc: "Pengembangan aplikasi web menggunakan PHP Native dan koneksi database MySQL."
    },
    {
        title: "Database & Data Handling",
        desc: "Perancangan tabel, relasi data, dan pengelolaan data menggunakan query SQL."
    },
    {
        title: "System Analysis",
        desc: "Analisis kebutuhan fungsional dan perancangan sistem informasi sederhana."
    },
    {
        title: "Dashboard & Reporting",
        desc: "Pembuatan dashboard untuk menampilkan data dan laporan aplikasi."
    },
    {
        title: "Debugging & Problem Solving",
        desc: "Pelacakan error dan pengecekan logika program menggunakan console dan testing manual."
    }
];

const skillsContainer = document.getElementById("skillsContainer");
skills.forEach(skill => {
    skillsContainer.innerHTML += `
        <div class="skill-card">
            <h4>${skill.title}</h4>
            <p>${skill.desc}</p>
        </div>
    `;
});

// ================= PROJECTS =================
const projects = [
    {
        title: "Dashboard Aplikasi",
        desc: "Dashboard web untuk menampilkan data transaksi dan informasi aplikasi secara terstruktur.",
        tech: "HTML, CSS, JavaScript"
    },
    {
        title: "Aplikasi Kasir",
        desc: "Sistem kasir berbasis web untuk pengelolaan produk, transaksi penjualan, dan laporan.",
        tech: "PHP Native, MySQL"
    },
    {
        title: "Sistem Kelola Gudang",
        desc: "Aplikasi manajemen stok barang, pencatatan barang masuk dan keluar, serta laporan inventaris.",
        tech: "PHP, MySQL, JavaScript"
    }
];

const projectContainer = document.getElementById("projectContainer");
projects.forEach(project => {
    projectContainer.innerHTML += `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
            <span class="tech">${project.tech}</span>
        </div>
    `;
});

// ================= COURSEWORK =================
const coursework = [
    {
        title: "Struktur HTML",
        detail: "Penerapan elemen HTML seperti heading, paragraf, list, link, image, video, tabel, dan form."
    },
    {
        title: "CSS & Layout",
        detail: "Penggunaan External CSS, box model, dan CSS Grid untuk mengatur tata letak halaman."
    },
    {
        title: "Responsive Web Design",
        detail: "Penerapan media query agar tampilan web menyesuaikan berbagai ukuran layar."
    },
    {
        title: "JavaScript Fundamental",
        detail: "Variabel, tipe data, array, object, function, event handling, dan manipulasi DOM."
    },
    {
        title: "Debugging",
        detail: "Penggunaan console.log untuk melacak error dan memastikan alur logika program."
    }
];

const courseContainer = document.getElementById("courseContainer");
coursework.forEach(item => {
    courseContainer.innerHTML += `
        <div class="project-card">
            <h3>${item.title}</h3>
            <p>${item.detail}</p>
        </div>
    `;
});
