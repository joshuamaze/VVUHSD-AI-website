import React from 'react';
import { ExternalLink, Sparkles, BookOpen, GraduationCap, LayoutGrid, FolderOpen } from 'lucide-react';

const Tools: React.FC = () => {
  const driveLink = "https://drive.google.com/drive/folders/1JwplS15rtJyk8Eq3BAV-0xvjuhjBD1id?usp=sharing";

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-display font-bold text-gray-900">AI Teacher Tools & Resources</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to implement, guide, and utilize AI in your classroom effectively.</p>
      </div>

      {/* Section 1: Teacher's Toolkit (Drive Access) */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
            <FolderOpen size={24} />
          </div>
          <h3 className="text-2xl font-display font-bold text-gray-900">Digital Toolkit</h3>
        </div>
        
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-indigo-100 rounded-full opacity-50 blur-2xl"></div>
          
          <div className="mb-6 md:mb-0 md:mr-6 relative z-10">
            <h4 className="text-xl font-bold text-indigo-900 mb-2">Access the Official Resource Drive</h4>
            <p className="text-indigo-700">Get direct access to all original files, high-resolution posters, handouts, and curriculum documents.</p>
          </div>
          <a
            href={driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all relative z-10"
          >
            <FolderOpen className="mr-2 h-5 w-5" />
            Open Google Drive
            <ExternalLink className="ml-2 h-4 w-4 opacity-70" />
          </a>
        </div>
      </div>

      {/* Section 2: Google Classroom AI */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <Sparkles size={24} />
          </div>
          <h3 className="text-2xl font-display font-bold text-gray-900">Google Classroom AI Hub</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100">
          <div className="bg-blue-600 p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-2">Native AI Integration</h3>
              <p className="text-blue-100 max-w-2xl mx-auto">
                Explore the official generative AI features built directly into the Google Workspace tools you already use.
              </p>
          </div>

          <div className="p-8 md:p-12 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-left">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <h4 className="font-bold text-gray-900 flex items-center mb-2">
                          <BookOpen className="h-4 w-4 mr-2 text-blue-600" /> Lesson Planning
                      </h4>
                      <p className="text-sm text-gray-600">Get ideas and structure for your next class using Gemini in Classroom.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <h4 className="font-bold text-gray-900 flex items-center mb-2">
                           <GraduationCap className="h-4 w-4 mr-2 text-blue-600" /> Student Support
                      </h4>
                      <p className="text-sm text-gray-600">Personalize content and provide real-time guided practice.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <h4 className="font-bold text-gray-900 flex items-center mb-2">
                           <Sparkles className="h-4 w-4 mr-2 text-blue-600" /> Auto-Grading
                      </h4>
                      <p className="text-sm text-gray-600">Use Practice Sets with AI-assisted insights and grading.</p>
                  </div>
              </div>

              <a 
                  href="https://classroom.google.com/ai" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                  Visit Google Classroom AI
                  <ExternalLink className="ml-2 h-5 w-5" />
              </a>
          </div>
        </div>
      </div>

      {/* Section 3: District AI Apps Portal */}
      <div className="border-t border-gray-200 pt-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-teal-100 rounded-lg text-teal-700">
            <LayoutGrid size={24} />
          </div>
          <h3 className="text-2xl font-display font-bold text-gray-900">District AI Apps Portal</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
           <div className="w-full h-[800px] relative bg-gray-50">
             <iframe 
               src="http://aiapps.vvuhsd.org/" 
               className="w-full h-full border-0"
               title="District AI Apps"
               sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
             ></iframe>
              <div className="absolute bottom-4 right-4">
                  <a 
                    href="http://aiapps.vvuhsd.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-white/90 backdrop-blur border border-gray-200 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Open in New Tab <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
              </div>
           </div>
        </div>
        <p className="text-center mt-4 text-xs text-gray-400 italic">
            Note: If the content above does not appear, your browser may be blocking embedded content. Use the "Open in New Tab" button.
        </p>
      </div>

    </div>
  );
};

export default Tools;