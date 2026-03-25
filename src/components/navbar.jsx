function Navbar(){
    const linkedinUrl = "https://www.linkedin.com/in/niranjan-sonawane-59079728a/";
    const email = "sonawanenirajan28@gmail.com";
    const githubUrl = "https://github.com/Gsish";

    return(
        <nav className="fixed left-0 w-full flex justify-center z-2">
          <div className="flex items-center justify-between
                          w-[100%] 
                         bg-white/5 backdrop-blur-sm border border-black/5
                          px-8 py-3
                          ">

            <div className="flex items-center gap-2 font-semibold text-gray-800">
            
              Niranjan
            </div>

            <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-black transition"
              >
                LinkedIn
              </a>
              <a href={`mailto:${email}`} className="hover:text-black transition">
                Email
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-black transition"
              >
                GitHub
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden md:block text-gray-600 hover:text-black transition"
              >
                LinkedIn →
              </a>
              <a
                href={`mailto:${email}`}
                className="text-gray-600 hover:text-black transition"
              >
                Email
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                View GitHub
              </a>
            </div>

          </div>
        </nav>
    )
}

export default Navbar