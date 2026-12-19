import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "./firebase";

import {
  CLOUD_NAME,
  UPLOAD_PRESET,
} from "./cloudinary";

import servicesBg from "./assets/services-bg.png";
import architectureBg from "./assets/architecture-bg.jpg";

import { useState, useEffect } from "react";


export default function App() {
  const [entered, setEntered] = useState(false);
  const [page, setPage] = useState(0);

  const pages = [
    <AboutPage key="about" />,
    <ServicesPage key="services" />,
    <PortfolioPage key="portfolio" />,
  ];

  const nextPage = () => {
    setPage((prev) => (prev + 1) % pages.length);
  };

  const prevPage = () => {
    setPage((prev) => (prev - 1 + pages.length) % pages.length);
  };

  return (
    <>
      {!entered ? (
        <Intro onEnter={() => setEntered(true)} />
      ) : (
        <MainSite
          page={pages[page]}
          onNext={nextPage}
          onBack={prevPage}
        />
      )}
    </>
  );
}


// --------------------------------------------------
// INTRO
// --------------------------------------------------

function Intro({ onEnter }) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    if (open) return;

    setOpen(true);

    setTimeout(() => {
      onEnter();
    }, 1400);
  };

  return (
    <div
      className="
        min-h-[100svh]
        w-full
        bg-[#111921]
        flex
        items-center
        justify-center
        overflow-hidden
        px-6
      "
    >
      <div
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
        className="
          relative
          w-[min(65vw,224px)] md:w-56
          h-[min(65svh,384px)] min-h-[260px] md:h-96 md:min-h-0
          cursor-pointer
          perspective-[2000px]
          select-none
        "
      >
        {/* OUTER FRAME */}
        <div
          className="
            absolute
            inset-0
            border-[6px]
            border-[#7E632E]
            rounded-sm
            shadow-[0_0_60px_rgba(0,0,0,0.7)]
            z-30
            pointer-events-none
          "
        />

        {/* LEFT DOOR */}
        <div
          className={`
            absolute
            left-0
            top-0
            w-1/2
            h-full
            bg-[#D8CEB9]
            border-r
            border-[#7E632E]
            origin-left
            transition-all
            duration-[1400ms]
            ease-in-out
            shadow-inner
            ${open ? "-translate-x-full rotate-y-[-35deg]" : ""}
          `}
        />

        {/* RIGHT DOOR */}
        <div
          className={`
            absolute
            right-0
            top-0
            w-1/2
            h-full
            bg-[#B3B2B3]
            border-l
            border-[#7E632E]
            origin-right
            transition-all
            duration-[1400ms]
            ease-in-out
            shadow-inner
            ${open ? "translate-x-full rotate-y-[35deg]" : ""}
          `}
        />

        {/* TEXT */}
        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            z-40
            pointer-events-none
          "
        >
          <p
            className="
              text-[#111921]
              tracking-[0.35em]
              sm:tracking-[0.5em]
              text-xs
              sm:text-sm
              uppercase
            "
          >
            Enter
          </p>
        </div>
      </div>
    </div>
  );
}


// --------------------------------------------------
// MAIN SITE NAVIGATION
// --------------------------------------------------

function MainSite({ page, onNext, onBack }) {
  const [showNav, setShowNav] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY <= 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className="
        min-h-screen
        bg-[#F5F3EF]
        relative
        overflow-x-hidden
        scroll-smooth
      "
    >
      {/* PAGE CONTENT */}
      <div className="min-h-screen">
        {page}
      </div>

      {/* NAVIGATION */}
      <div
        className={`
          fixed
          bottom-6
          sm:bottom-10
          md:bottom-14
          w-full
          flex
          justify-between
          px-5
          sm:px-8
          md:px-16
          lg:px-40
          pointer-events-none
          transition-all
          duration-500
          z-40

          ${
            showNav
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }
        `}
      >
        {/* BACK */}
        <button
          onClick={onBack}
          className="
            flex
            items-center
            gap-2
            sm:gap-3
            text-[#7E632E]
            hover:-translate-x-1
            transition
            duration-300
            pointer-events-auto
          "
        >
          <span className="text-3xl sm:text-4xl md:text-5xl">
            ←
          </span>

          <span className="uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm">
            Back
          </span>
        </button>

        {/* NEXT */}
        <button
          onClick={onNext}
          className="
            flex
            items-center
            gap-2
            sm:gap-3
            text-[#7E632E]
            hover:translate-x-1
            transition
            duration-300
            pointer-events-auto
          "
        >
          <span className="uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm">
            Next
          </span>

          <span className="text-3xl sm:text-4xl md:text-5xl">
            →
          </span>
        </button>
      </div>
    </div>
  );
}


// --------------------------------------------------
// ABOUT PAGE
// --------------------------------------------------

function AboutPage() {
  return (
    <div
      className="
        relative
        w-full
        min-h-screen
        overflow-hidden
        flex
        flex-col
        items-center
        justify-center
        md:flex
        md:items-center
        md:justify-center
      "
    >
      {/* MAIN BACKGROUND IMAGE */}
      <img
        src={architectureBg}
        alt=""
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          opacity-40
          pointer-events-none
          select-none
        "
      />

      {/* TOP LEFT LINE */}
      <div
        className="
          hidden
          md:block
          absolute
          top-16
          left-20
          w-80
          h-[1px]
          bg-[#7E632E]
          opacity-40
          rotate-[10deg]
        "
      />

      {/* BOTTOM RIGHT LINE */}
      <div
        className="
          hidden
          md:block
          absolute
          bottom-28
          right-24
          w-80
          h-[1px]
          bg-[#7E632E]
          opacity-30
          rotate-[-10deg]
        "
      />

      {/* LEFT DRAWING FRAME */}
      <div
        className="
          hidden
          md:block
          absolute
          left-24
          bottom-32
          w-64
          h-64
          border
          border-[#D8CEB9]
          backdrop-blur-[1px]
          overflow-hidden
        "
      >
        <img
          src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=800&auto=format&fit=crop"
          alt=""
          className="
            w-full
            h-full
            object-cover
            opacity-30
            grayscale
          "
        />
      </div>

      {/* RIGHT DRAWING FRAME */}
      <div
        className="
          hidden
          md:block
          absolute
          right-24
          top-40
          w-56
          h-56
          border
          border-[#D8CEB9]
          overflow-hidden
        "
      >
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop"
          alt=""
          className="
            w-full
            h-full
            object-cover
            opacity-30
            grayscale
          "
        />
      </div>

      {/* CENTER CONTENT */}
      <div
        className="
          relative
          z-10
          text-center
          w-full
          max-w-2xl
          px-6
          py-24
          md:px-0
          md:py-0
        "
      >
        {/* CLOUD BACKGROUND */}
        <div
          className="
            absolute
            inset-0
            -z-10
            blur-3xl
            opacity-90
            bg-[radial-gradient(circle,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.82)_40%,rgba(255,255,255,0)_75%)]
            scale-[1.4]
            md:scale-[1.8]
          "
        />

        {/* SMALL LABEL */}
        <p
          className="
            uppercase
            tracking-[0.25em]
            md:tracking-[0.5em]
            text-[#7E632E]
            text-[10px]
            sm:text-xs
            md:text-sm
            mb-6
            md:mb-8
          "
        >
          Remote Architecture Practice
        </p>

        {/* TITLE */}
        <h1
          className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            text-[#111921]
            mb-7
            md:mb-10
            tracking-tight
            leading-none
          "
        >
          Aster Atelier
        </h1>

        {/* DESCRIPTION */}
        <p
          className="
            text-[#253847]
            text-base
            sm:text-lg
            md:text-xl
            leading-relaxed
            md:leading-loose
            max-w-3xl
            mx-auto
          "
        >
          Drafting, visualization, concept modeling,
          presentation design, and architectural support
          for studios, students, and independent projects.
        </p>
      </div>

      {/* CONTACT STRIP */}
      <div
        className="
          relative
          md:absolute
          bottom-0
          left-0
          w-full
          bg-[#0D0D0D]
          border-t
          border-[#D8CEB9]/20
          z-20
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            md:px-10
            py-5
            flex
            flex-col
            md:flex-row
            items-center
            justify-center
            gap-5
            md:gap-8
          "
        >
          {/* EMAILS */}
          <div className="text-center md:text-right">
            <p
              className="
                text-[#D8CEB9]
                uppercase
                tracking-[0.3em]
                text-[11px]
                mb-1
              "
            >
              Email
            </p>

            <a
              href="mailto:vptejistha@gmail.com"
              className="
                block
                text-white
                text-xs
                sm:text-sm
                tracking-wide
                hover:text-[#D8CEB9]
                transition
              "
            >
              vptejistha@gmail.com
            </a>

            <a
              href="mailto:tejistha.250barch048@sushantuniversity.edu.in"
              className="
                block
                text-white/80
                text-xs
                sm:text-sm
                tracking-wide
                hover:text-[#D8CEB9]
                transition
                break-all
                sm:break-normal
              "
            >
              tejistha.250barch048@sushantuniversity.edu.in
            </a>
          </div>

          {/* DIVIDER */}
          <div
            className="
              hidden
              md:block
              w-px
              h-12
              bg-[#D8CEB9]/60
            "
          />

          {/* PHONE */}
          <div className="text-center md:text-left">
            <p
              className="
                text-[#D8CEB9]
                uppercase
                tracking-[0.3em]
                text-[11px]
                mb-1
              "
            >
              Contact
            </p>

            <a
              href="tel:+919599658672"
              className="
                text-white
                text-xs
                sm:text-sm
                tracking-wide
                hover:text-[#D8CEB9]
                transition
              "
            >
              +91 95996 58672
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


// --------------------------------------------------
// SERVICES PAGE
// --------------------------------------------------

function ServicesPage() {
  return (
    <div
      className="
        min-h-screen
        w-full
        flex
        flex-col
        items-center
        justify-center
        relative
        overflow-hidden
        px-4
        py-24
        md:px-0
        md:py-0
      "
    >
      {/* BACKGROUND IMAGE */}
      <img
        src={servicesBg}
        alt=""
        className="
          absolute
          inset-0
          w-full
          h-full
          object-contain
          scale-125
          md:scale-150
          opacity-30
          pointer-events-none
          select-none
        "
      />

      {/* CONTENT */}
      <div
        className="
          relative
          z-10
          flex
          flex-col
          items-center
          w-full
          max-w-6xl
        "
      >
        {/* HEADING */}
        <h1
          className="
            text-4xl
            sm:text-5xl
            text-[#111921]
            mb-10
            md:mb-16
            text-center
          "
        >
          Services
        </h1>

        {/* SERVICE CARDS */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-6
            md:gap-10
            w-full
            max-w-[320px]
            md:max-w-none
            md:w-auto
          "
        >
          {/* DRAFTING */}
          <div
            className="
              bg-[#D8CEB9]
              p-7
              md:p-10
              rounded-2xl
              w-full
              md:w-[320px]
            "
          >
            <h2 className="text-2xl mb-5 text-[#111921]">
              Drafting
            </h2>

            <p className="text-[#253847] leading-relaxed">
              CAD drawings, plans, sections and elevations.
            </p>
          </div>

          {/* 3D MODELING */}
          <div
            className="
              bg-[#B3B2B3]
              p-7
              md:p-10
              rounded-2xl
              w-full
              md:w-[320px]
            "
          >
            <h2 className="text-2xl mb-5 text-[#111921]">
              3D Modeling
              <br />
              Revit Modeling
            </h2>

            <p className="text-[#253847] leading-relaxed">
              SketchUp concept models and Revit modeling support.
            </p>
          </div>

          {/* RENDERING */}
          <div
            className="
              bg-[#7E632E]
              p-7
              md:p-10
              rounded-2xl
              w-full
              md:w-[320px]
            "
          >
            <h2 className="text-2xl mb-5 text-white">
              Rendering
            </h2>

            <p className="text-white leading-relaxed">
              D5 Render visualizations and atmospheric imagery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


// --------------------------------------------------
// PORTFOLIO PAGE
// --------------------------------------------------

function PortfolioPage() {
  const [showAdmin, setShowAdmin] = useState(false);

  const [adminUnlocked, setAdminUnlocked] = useState(
    localStorage.getItem("adminUnlocked") === "true"
  );

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const snapshot = await getDocs(
          collection(db, "projects")
        );

        const data = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setProjects(data);
      } catch (error) {
        console.error("Error loading projects:", error);
      }
    };

    loadProjects();
  }, []);

  return (
    <div
      className="
        max-w-6xl
        w-full
        relative
        mx-auto
        px-4
        sm:px-6
        md:px-0
        pb-28
      "
    >
      {/* TITLE */}
      <h1
        className="
          text-4xl
          sm:text-5xl
          text-[#111921]
          mb-10
          md:mb-12
          text-center
          mt-24
          md:mt-20
        "
      >
        Portfolio
      </h1>

      {/* SMALL ADMIN BUTTON */}
      <button
        onClick={() => setShowAdmin(true)}
        className="
          absolute
          top-5
          right-4
          md:top-0
          md:right-0
          text-xs
          tracking-[0.3em]
          uppercase
          text-[#7E632E]
          opacity-60
          hover:opacity-100
          transition
        "
      >
        Admin
      </button>

      {/* PROJECT GRID */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-6
          md:gap-8
        "
      >
        {projects.map((project, index) => (
          <div
            key={project.id || index}
            className="
              bg-white
              rounded-2xl
              overflow-hidden
              border
              border-[#D8CEB9]
              shadow-lg
              hover:shadow-2xl
              transition
              duration-300
            "
          >
            {/* THUMBNAIL */}
            {project.thumbnail && (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="
                  w-full
                  h-52
                  sm:h-64
                  object-cover
                "
              />
            )}

            {/* CONTENT */}
            <div className="p-5 sm:p-6">
              <h2
                className="
                  text-xl
                  sm:text-2xl
                  text-[#111921]
                  break-words
                "
              >
                {project.title}
              </h2>

              <p
                className="
                  text-[#253847]
                  mt-3
                  text-sm
                  sm:text-base
                  leading-relaxed
                "
              >
                {project.description}
              </p>

              {/* BUTTONS */}
              <div
                className="
                  flex
                  gap-3
                  mt-6
                  flex-wrap
                "
              >
                {/* OPEN PROJECT FILE */}
                <a
                  href={project.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    bg-[#253847]
                    text-white
                    px-4
                    sm:px-5
                    py-2
                    rounded-lg
                    text-sm
                    sm:text-base
                    text-center
                    hover:bg-[#111921]
                    transition
                  "
                >
                  {project.type === "video" ? "Watch Video" : "Open PDF"}
                </a>

                {/* ADMIN ONLY BUTTONS */}
                {adminUnlocked === true && (
                  <>
                    {/* EDIT */}
                    <button
                      onClick={() => {
                        const adminPassword = prompt(
                          "Enter admin password"
                        );

                        if (adminPassword !== "tsstudio123") {
                          alert("Access denied");
                          return;
                        }

                        localStorage.setItem(
                          "editingProject",
                          JSON.stringify(project)
                        );

                        setShowAdmin(true);
                      }}
                      className="
                        bg-[#7E632E]
                        text-white
                        px-4
                        sm:px-5
                        py-2
                        rounded-lg
                        text-sm
                        sm:text-base
                        hover:opacity-90
                        transition
                      "
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={async () => {
                        const adminPassword = prompt(
                          "Enter admin password"
                        );

                        if (adminPassword !== "tsstudio123") {
                          alert("Access denied");
                          return;
                        }

                        const confirmed = window.confirm(
                          "Delete this project?"
                        );

                        if (!confirmed) return;

                        try {
                          await deleteDoc(
                            doc(db, "projects", project.id)
                          );

                          setProjects((currentProjects) =>
                            currentProjects.filter(
                              (p) => p.id !== project.id
                            )
                          );
                        } catch (error) {
                          console.error(error);
                          alert("Could not delete project.");
                        }
                      }}
                      className="
                        bg-[#111921]
                        text-white
                        px-4
                        sm:px-5
                        py-2
                        rounded-lg
                        text-sm
                        sm:text-base
                        hover:opacity-90
                        transition
                      "
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADMIN MODAL */}
      {showAdmin && (
        <AdminPanel
          onClose={() => setShowAdmin(false)}
          projects={projects}
          setProjects={setProjects}
          setAdminUnlocked={setAdminUnlocked}
        />
      )}
    </div>
  );
}


// --------------------------------------------------
// ADMIN PANEL
// --------------------------------------------------

function AdminPanel({
  onClose,
  projects,
  setProjects,
  setAdminUnlocked,
}) {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  // Safely retrieve the project currently being edited.
  const [editingProject] = useState(() => {
    try {
      const savedProject = localStorage.getItem("editingProject");
      return savedProject ? JSON.parse(savedProject) : null;
    } catch (error) {
      console.error("Could not read editing project:", error);
      return null;
    }
  });

  const [title, setTitle] = useState(
    editingProject?.title || ""
  );

  const [description, setDescription] = useState(
    editingProject?.description || ""
  );

  const [file, setFile] = useState(
    editingProject?.file || ""
  );

  const [thumbnail, setThumbnail] = useState(
    editingProject?.thumbnail || ""
  );

  // SAVE OR UPDATE PROJECT
  const addProject = async () => {
    if (!title.trim() || !description.trim() || !file) {
      alert("Please enter a title, description and upload a project file.");
      return;
    }

    const projectData = {
      title: title.trim(),
      description: description.trim(),
      file,
      thumbnail,
      type: file.toLowerCase().includes(".mp4") ||
        file.toLowerCase().includes(".webm") ||
        file.toLowerCase().includes(".mov")
          ? "video"
          : "pdf",
    };

    try {
      if (editingProject?.id) {
        // UPDATE EXISTING PROJECT
        await updateDoc(
          doc(db, "projects", editingProject.id),
          projectData
        );

        setProjects((currentProjects) =>
          currentProjects.map((p) =>
            p.id === editingProject.id
              ? {
                  ...projectData,
                  id: p.id,
                }
              : p
          )
        );
      } else {
        // ADD NEW PROJECT
        const newDoc = await addDoc(
          collection(db, "projects"),
          projectData
        );

        setProjects((currentProjects) => [
          ...currentProjects,
          {
            id: newDoc.id,
            ...projectData,
          },
        ]);
      }

      localStorage.removeItem("editingProject");

      setTitle("");
      setDescription("");
      setFile("");
      setThumbnail("");

      onClose();
    } catch (error) {
      console.error("Could not save project:", error);
      alert("Could not save project.");
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/40
        flex
        items-center
        justify-center
        z-50
        p-4
        overflow-y-auto
      "
    >
      <div
        className="
          bg-[#F5F3EF]
          p-5
          sm:p-8
          md:p-10
          rounded-2xl
          w-full
          max-w-[500px]
          max-h-[90dvh]
          overflow-y-auto
          shadow-2xl
        "
      >
        {!authenticated ? (
          // LOGIN SCREEN
          <div className="space-y-4">
            <div className="flex justify-between items-center gap-4">
              <h2 className="text-2xl text-[#111921]">
                Admin Access
              </h2>

              <button
                onClick={onClose}
                className="
                  text-xl
                  text-[#111921]
                  hover:opacity-60
                  transition
                "
              >
                ✕
              </button>
            </div>

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (password === "tsstudio123") {
                    setAuthenticated(true);

                    localStorage.setItem(
                      "adminUnlocked",
                      "true"
                    );

                    setAdminUnlocked(true);
                  } else {
                    alert("Wrong password");
                  }
                }
              }}
              className="
                w-full
                p-3
                rounded-lg
                border
                text-base
              "
            />

            <button
              onClick={() => {
                if (password === "tsstudio123") {
                  setAuthenticated(true);

                  localStorage.setItem(
                    "adminUnlocked",
                    "true"
                  );

                  setAdminUnlocked(true);
                } else {
                  alert("Wrong password");
                }
              }}
              className="
                bg-[#253847]
                text-white
                px-6
                py-3
                rounded-lg
                hover:opacity-90
                transition
              "
            >
              Enter
            </button>
          </div>
        ) : (
          // ADMIN FORM
          <div className="space-y-4">
            {/* HEADER */}
            <div
              className="
                flex
                justify-between
                items-center
                gap-4
              "
            >
              <h2 className="text-xl sm:text-2xl text-[#111921]">
                {editingProject ? "Edit Project" : "Add Project"}
              </h2>

              <button
                onClick={() => {
                  localStorage.removeItem("editingProject");
                  onClose();
                }}
                className="
                  text-xl
                  text-[#111921]
                  hover:opacity-60
                  transition
                  shrink-0
                "
              >
                ✕
              </button>
            </div>

            {/* TITLE */}
            <input
              type="text"
              placeholder="Project Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="
                w-full
                p-3
                rounded-lg
                border
                text-base
              "
            />

            {/* DESCRIPTION */}
            <textarea
              placeholder="Project Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="
                w-full
                p-3
                rounded-lg
                border
                h-28
                text-base
              "
            />

            {/* PDF / VIDEO UPLOAD */}
            <div className="space-y-2">
              <label className="block text-[#253847] font-medium">
                Project File (PDF / Video)
              </label>

              <input
                type="file"
                accept=".pdf,video/mp4,video/webm,video/quicktime"
                onChange={async (e) => {
                  try {
                    const uploadedFile = e.target.files[0];

                    if (!uploadedFile) return;

                    const formData = new FormData();

                    formData.append("file", uploadedFile);

                    formData.append(
                      "upload_preset",
                      UPLOAD_PRESET
                    );

                    let endpoint;

                    if (uploadedFile.type === "application/pdf") {
                      endpoint = "raw/upload";
                    } else if (
                      uploadedFile.type.startsWith("video")
                    ) {
                      endpoint = "video/upload";
                    } else {
                      alert("Unsupported file");
                      return;
                    }

                    console.log("TYPE:", uploadedFile.type);
                    console.log("ENDPOINT:", endpoint);

                    const response = await fetch(
                      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${endpoint}`,
                      {
                        method: "POST",
                        body: formData,
                      }
                    );

                    const data = await response.json();

                    console.log("DATA:", data);

                    if (!response.ok || data.error) {
                      throw new Error(
                        data.error?.message || "File upload failed"
                      );
                    }

                    setFile(data.secure_url);

                    // Videos get an automatic thumbnail.
                    // PDFs use a separately uploaded preview image.
                    if (uploadedFile.type.startsWith("video")) {
                      const thumbnailURL =
                        `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0/${data.public_id}.jpg`;

                      setThumbnail(thumbnailURL);
                    }
                  } catch (error) {
                    console.error(error);
                    alert(error.message);
                  }
                }}
                className="
                  w-full
                  p-3
                  rounded-lg
                  border
                  bg-white
                  text-sm
                "
              />

              {file && (
                <p className="text-xs text-[#253847] break-all">
                  Project file uploaded successfully.
                </p>
              )}
            </div>

            {/* PROJECT THUMBNAIL */}
            <div className="space-y-2">
              <label className="block text-[#253847] font-medium">
                Project Preview Image (JPG / PNG)
              </label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={async (e) => {
                  try {
                    const imageFile = e.target.files[0];

                    if (!imageFile) return;

                    const formData = new FormData();

                    formData.append("file", imageFile);

                    formData.append(
                      "upload_preset",
                      UPLOAD_PRESET
                    );

                    const response = await fetch(
                      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                      {
                        method: "POST",
                        body: formData,
                      }
                    );

                    const data = await response.json();

                    if (!response.ok || data.error) {
                      throw new Error(
                        data.error?.message || "Image upload failed"
                      );
                    }

                    setThumbnail(data.secure_url);

                    alert("Preview image uploaded!");
                  } catch (error) {
                    console.error(error);
                    alert(error.message);
                  }
                }}
                className="
                  w-full
                  p-3
                  rounded-lg
                  border
                  bg-white
                  text-sm
                "
              />

              {/* THUMBNAIL PREVIEW */}
              {thumbnail && (
                <img
                  src={thumbnail}
                  alt="Project preview"
                  className="
                    w-full
                    h-40
                    object-cover
                    rounded-lg
                  "
                />
              )}
            </div>

            {/* SAVE */}
            <button
              onClick={addProject}
              className="
                bg-[#253847]
                text-white
                px-6
                py-3
                rounded-lg
                w-full
                sm:w-auto
                hover:opacity-90
                transition
              "
            >
              {editingProject ? "Save Changes" : "Add Project"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}