import React from 'react';
import { FiLock, FiMail, FiPhone, FiLinkedin, FiGithub, FiGlobe } from 'react-icons/fi';

const AboutContact = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Sidebar - Sticky */}
          <div className="lg:col-span-4 space-y-8 relative">
            <div className="lg:sticky lg:top-32">
              {/* Profile Image with cinematic vignette */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl bg-[#0b0f19] mb-8 mx-auto lg:mx-0">
                <img 
                  src="/portfolioIMG.jfif" 
                  alt="Guy Cohen" 
                  className="w-full h-full object-cover opacity-90 saturate-50 contrast-125" 
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0b0f19_90%)]"></div>
              </div>

              {/* Location */}
              <div className="flex flex-col items-center lg:items-start space-y-6">    
                {/* Languages */}
                <div className="flex space-x-3">
                  <span className="px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-gray-300 bg-white/5 hover:bg-white/10 transition-colors cursor-default">English</span>
                  <span className="px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-gray-300 bg-white/5 hover:bg-white/10 transition-colors cursor-default">Hebrew</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-8">
            
            {/* Header Area */}
            <div className="mb-12 text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">Guy Cohen</h1>
              <h2 className="text-xl md:text-2xl text-gray-400 font-light mb-8">Software Developer</h2>
              
              {/* Contact Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <a href="https://github.com/GuyC21" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white transition-all">
                  <FiGithub className="w-5 h-5 flex-shrink-0" /> <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/guycohen21/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-[#0077B5]/10 hover:border-[#0077B5]/50 hover:text-[#0077B5] transition-all">
                  <FiLinkedin className="w-5 h-5 flex-shrink-0" /> <span>LinkedIn</span>
                </a>
                <a href="mailto:e4guycohen@outlook.com" className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-neon-blue/10 hover:border-neon-blue/50 hover:text-neon-blue transition-all">
                  <FiMail className="w-5 h-5 flex-shrink-0 text-gray-300" /> <span>Email</span>
                </a>
              </div>
            </div>

            {/* Bio */}
            <div className="prose prose-invert max-w-none mb-20">
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                About to graduate from Holon Institute of Technology with a B.Sc in Computer Science. Former Data Analysis team leader. Looking to apply the analytical background and web development skills in a Developer role.
              </p>
            </div>

            {/* Work Experience Section */}
            <div>
              <h3 className="text-4xl font-bold text-white mb-12 tracking-tight">Work Experience</h3>
              
              <div className="space-y-16">
                
                {/* Role 1 */}
                <div className="relative border-l border-white/10 pl-8 pb-4 group hover:border-white/30 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-neon-blue rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(0,255,255,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <h4 className="text-2xl font-bold text-white">Sheba Medical Center (College Project)</h4>
                    <span className="text-sm text-gray-500 font-mono mt-1 sm:mt-0 bg-white/5 px-3 py-1 rounded-full">Sep 2025 - June 2026</span>
                  </div>
                  <h5 className="text-neon-blue font-medium mb-6 text-lg">Front-End Developer</h5>
                  <ul className="list-disc list-inside text-gray-400 space-y-3 text-base leading-relaxed">
                    <li>Engineered the client-side architecture using React, React Router and JavaScript for a platform connecting researchers with students and interns interested in clinical experience, successfully supporting 200+ active users.</li>
                    <li>Developed a fully responsive interface, ensuring a seamless user experience across mobile and desktop for both researchers and students.</li>
                    <li>Managed version control and codebase integration using GitHub, Collaborated closely with the backend team to define API structure and establish clear communication guidelines and data retrieval workflows</li>
                  </ul>
                </div>

                {/* Role 2 */}
                <div className="relative border-l border-white/10 pl-8 pb-4 group hover:border-white/30 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-gray-600 rounded-full -left-[6.5px] top-2 group-hover:bg-white/50 transition-colors duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-6">
                    <h4 className="text-2xl font-bold text-white">Public Sector</h4>
                    <span className="text-sm text-gray-500 font-mono mt-1 sm:mt-0 bg-white/5 px-3 py-1 rounded-full">2018-2021, 2023-2025</span>
                  </div>

                  {/* First Position */}
                  <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
                      <h5 className="text-neon-blue font-medium text-lg">Data Analytics Team Leader</h5>
                      <span className="text-xs text-gray-500 font-mono mt-1 sm:mt-0">2020 - 2021</span>
                    </div>
                    <ul className="list-disc list-inside text-gray-400 space-y-3 text-base leading-relaxed">
                      <li>Lead a team of 5 Data Analysts</li>
                      <li>Analyzed large datasets using SOLR and SQL to extract actionable insights using dashboards and reports to convey complex data in a simplified way.</li>
                      <li>Led projects improving team efficiency and workflows.</li>
                      <li>Executed short and long-term projects while interacting effectively with several multidisciplinary teams.</li>
                      <li>Implemented training programs for effective integration of new members to the team.</li>
                    </ul>
                  </div>

                  {/* Second Position (Filler for the next one in the same company) */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
                      <h5 className="text-gray-300 font-medium text-lg">Data Analyst</h5>
                      <span className="text-xs text-gray-500 font-mono mt-1 sm:mt-0">2018 - 2020, 2023 - 2025</span>
                    </div>
                    <ul className="list-disc list-inside text-gray-400 space-y-3 text-base leading-relaxed">
                      <li>Integrated complex data from multiple systems to generate clear insights.</li>
                      <li>Analyzed extensive datasets efficiently.</li>
                      <li>Operated effectively in fast-paced, dynamic environments.</li>
                      <li>Utilized advanced data retrieval technologies.</li>
                      <li>Collaborated closely with technological departments and large teams (~30 members).</li>
                    </ul>
                  </div>
                </div>

                {/* Role 3 */}
                <div className="relative border-l border-white/10 pl-8 pb-4 group hover:border-white/30 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-neon-blue rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(0,255,255,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <h4 className="text-2xl font-bold text-white">First Robotics Competition</h4>
                    <span className="text-sm text-gray-500 font-mono mt-1 sm:mt-0 bg-white/5 px-3 py-1 rounded-full">2015 - 2018</span>
                  </div>
                  <h5 className="text-neon-blue font-medium mb-6 text-lg">Team Leader and Member</h5>
                  <ul className="list-disc list-inside text-gray-400 space-y-3 text-base leading-relaxed">
                    <li>Took part at leading the team to high ranking at the Israeli Championship.</li>
                    <li>Participated at the International Championship at Detroit.</li>
                  </ul>
                </div>

              </div>
            </div>

            {/* Education Section */}
            <div className="mt-20">
              <h3 className="text-4xl font-bold text-white mb-12 tracking-tight">Education</h3>
              
              <div className="space-y-16">
                
                {/* Filler Education 1 */}
                <div className="relative border-l border-white/10 pl-8 pb-4 group hover:border-white/30 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-neon-blue rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(0,255,255,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 gap-y-2">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h4 className="text-2xl font-bold text-white">Holon Institute Of Technology</h4>
                      <span className="text-neon-blue font-mono text-sm bg-neon-blue/10 px-2.5 py-0.5 rounded border border-neon-blue/20">GPA: 90</span>
                    </div>
                    <span className="text-sm text-gray-500 font-mono mt-1 sm:mt-0 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">2023-2026</span>
                  </div>
                  <h5 className="text-gray-300 font-medium mb-6 text-lg">B.Sc. in Computer Science</h5>
                  
                  {/* Key Courses Section */}
                  <div className="mt-6">
                    <h6 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 border-b border-white/10 pb-2 inline-block">Key Coursework</h6>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { name: "Data Structures", grade: 94 },
                        { name: "Data Structures", grade: 94 },
                        { name: "Object Oriented Programming", grade: 98 },
                        { name: "Intro To Computer Science", grade: 95 },
                        { name: "Automata and Formal Languages", grade: 100 },
                        { name: "Complexity", grade: 98}
                      ].map((course, i) => (
                        <div key={i} className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 hover:border-neon-blue/30 transition-colors">
                          <span className="text-sm text-gray-300">{course.name}</span>
                          <span className="text-sm font-mono text-neon-blue font-medium">{course.grade}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;
