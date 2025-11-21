import React, { useState, useEffect } from 'react';
import { 
  Briefcase, GraduationCap, Users, Menu, X, MapPin, DollarSign, 
  Send, CheckCircle, Search, Building, ArrowRight 
} from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";

// --- 1. PASTE YOUR FIREBASE CONFIG HERE ---
// (Go to Firebase Console -> Project Settings -> General -> Your Apps -> SDK Setup)
const firebaseConfig = {
  apiKey: "AIzaSyAKM0Xj3c7sudcZCm8k9iEOddODQORl4IA",
  authDomain: "empowher-app.firebaseapp.com",
  projectId: "empowher-app",
  storageBucket: "empowher-app.firebasestorage.app",
  messagingSenderId: "29084952322",
  appId: "1:29084952322:web:21c3e8f4a9b3d15e74c41b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// --- STATIC DATA (Courses don't change often) ---
const COURSES = [
  {
    id: 1,
    title: "Introduction to Web Development",
    category: "Tech",
    level: "Beginner",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    description: "Learn HTML, CSS, and Basic JavaScript to build your first website."
  },
  {
    id: 2,
    title: "Digital Marketing Mastery",
    category: "Marketing",
    level: "Intermediate",
    duration: "6 Weeks",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80",
    description: "Master social media strategies, SEO, and content marketing."
  },
  {
    id: 3,
    title: "Remote Work Soft Skills",
    category: "Personal Dev",
    level: "All Levels",
    duration: "2 Weeks",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
    description: "Communication, time management, and tools for remote success."
  },
  {
    id: 4,
    title: "Data Analysis with Python",
    category: "Data Science",
    level: "Advanced",
    duration: "8 Weeks",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    description: "Analyze data sets and create visualizations using Python libraries."
  }
];

// --- COMPONENTS ---

const Navbar = ({ setPage, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { name: 'Home', value: 'home' },
    { name: 'Find Jobs', value: 'jobs' },
    { name: 'Post a Job', value: 'employer' },
    { name: 'Upskill Courses', value: 'courses' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <span className="text-2xl font-bold text-purple-700">Empow<span className="text-teal-500">Her</span></span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => setPage(item.value)}
                className={`${currentPage === item.value ? 'text-purple-700 border-b-2 border-purple-700' : 'text-gray-500 hover:text-purple-600'} px-3 py-2 text-sm font-medium transition-colors duration-200`}
              >
                {item.name}
              </button>
            ))}
            <button onClick={() => setPage('home')} className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition">Contact Us</button>
          </div>
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-purple-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button key={item.value} onClick={() => { setPage(item.value); setIsOpen(false); }} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-purple-600 hover:bg-gray-50">
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Home = ({ setPage }) => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.target);
    // --- WEB3FORMS SETUP ---
    // 1. Go to https://web3forms.com/
    // 2. Enter your email to get an Access Key.
    // 3. Paste it below.
    formData.append("access_key", "195725f0-3a18-4f09-a0dc-d6921f302cd3"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const result = await response.json();
      if (result.success) {
        setFormStatus('success');
      } else {
        alert("Something went wrong. Please try again.");
        setFormStatus('idle');
      }
    } catch (error) {
      console.error("Error:", error);
      setFormStatus('idle');
    }
  };

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-purple-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Empowering Women Through <span className="text-purple-600">Work & Skills</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">Join a community dedicated to bridging the gender gap in tech and remote work.</p>
            <div className="flex space-x-4">
              <button onClick={() => setPage('jobs')} className="bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 shadow-lg transition">Find Jobs</button>
              <button onClick={() => setPage('employer')} className="bg-white text-purple-600 border border-purple-200 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 shadow-md transition">Post a Job</button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" alt="Empowerment" className="rounded-2xl shadow-2xl w-full max-w-md object-cover h-96" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose EmpowHer?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-purple-50 rounded-xl hover:shadow-xl transition">
              <Briefcase className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Flexible Jobs</h3>
              <p className="text-gray-600">Curated remote and flexible roles.</p>
            </div>
            <div className="p-8 bg-teal-50 rounded-xl hover:shadow-xl transition">
              <GraduationCap className="w-12 h-12 text-teal-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Skill Development</h3>
              <p className="text-gray-600">Courses to close the talent gap.</p>
            </div>
            <div className="p-8 bg-pink-50 rounded-xl hover:shadow-xl transition">
              <Users className="w-12 h-12 text-pink-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Community</h3>
              <p className="text-gray-600">Mentorship and peer support.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-20 bg-gray-50" id="contact">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Get in Touch</h2>
            {formStatus === 'success' ? (
              <div className="text-center py-10">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800">Message Sent!</h3>
                <button onClick={() => setFormStatus('idle')} className="mt-6 text-purple-600 hover:underline">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input required name="name" type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input required name="email" type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea required name="message" rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500"></textarea>
                </div>
                <button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex justify-center items-center">
                  {formStatus === 'submitting' ? 'Sending...' : <><Send size={18} className="mr-2" /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const EmployerPage = ({ setPage }) => {
  const [formData, setFormData] = useState({
    title: '', company: '', location: 'Remote', type: 'Full-time', salary: '', skills: '', description: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      // Add data to Firestore "jobs" collection
      await addDoc(collection(db, "jobs"), {
        ...formData,
        createdAt: new Date()
      });
      
      setStatus('success');
      setFormData({ title: '', company: '', location: 'Remote', type: 'Full-time', salary: '', skills: '', description: '' });
      
      setTimeout(() => {
        setStatus('idle');
        setPage('jobs');
      }, 2000);
    } catch (error) {
      console.error("Error posting job:", error);
      alert("Error posting job. See console.");
      setStatus('idle');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-purple-700 p-8 text-white">
          <h2 className="text-3xl font-bold">Employer Portal</h2>
          <p className="opacity-80 mt-2">Post a job to the live database.</p>
        </div>

        {status === 'success' ? (
          <div className="p-12 text-center">
             <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
             <h3 className="text-2xl font-bold text-gray-800">Job Posted Successfully!</h3>
             <p className="text-gray-600 mt-2">Redirecting to job board...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <select value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500">
                  <option>Remote</option>
                  <option>On-Site</option>
                  <option>Hybrid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500">
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Freelance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range</label>
                <input value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
              <input required value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500" placeholder="e.g. React, Marketing" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Description</label>
              <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="5" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-purple-500"></textarea>
            </div>

            <button type="submit" disabled={status === 'loading'} className="w-full bg-purple-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-purple-700 transition shadow-lg">
              {status === 'loading' ? 'Posting...' : 'Post Job Now'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const JobSeekerPage = ({ jobs, loading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [applyingJob, setApplyingJob] = useState(null);

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fadeIn min-h-screen">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Your Next Role</h2>
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input type="text" placeholder="Search jobs..." className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none shadow-sm" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div className="text-center text-gray-500">Loading live jobs...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed">
              <p className="text-gray-500">No jobs found. Be the first to post one!</p>
            </div>
          ) : (
            filteredJobs.map(job => (
              <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition border-l-4 border-l-purple-500">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                    <p className="text-purple-600 font-medium">{job.company}</p>
                    <div className="flex gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center"><MapPin size={14} className="mr-1"/> {job.location}</span>
                      <span className="flex items-center"><Briefcase size={14} className="mr-1"/> {job.type}</span>
                      <span className="flex items-center"><DollarSign size={14} className="mr-1"/> {job.salary}</span>
                    </div>
                  </div>
                  <button onClick={() => setApplyingJob(job)} className="bg-teal-500 text-white px-6 py-2 rounded-lg font-medium">Apply</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {applyingJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold text-lg">Apply to {applyingJob.company}</h3>
              <button onClick={() => setApplyingJob(null)}><X size={20}/></button>
            </div>
            <p className="text-gray-600 mb-6">To apply, please send your resume to <strong>careers@{applyingJob.company.replace(/\s+/g, '').toLowerCase()}.com</strong></p>
            <button onClick={() => setApplyingJob(null)} className="w-full bg-gray-900 text-white py-2 rounded-lg">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

const CoursesPage = () => (
  <div className="max-w-7xl mx-auto px-4 py-12 animate-fadeIn">
    <h2 className="text-3xl font-bold text-center mb-12">Upskill & Grow</h2>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {COURSES.map(course => (
        <div key={course.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
          <img src={course.image} alt={course.title} className="h-48 w-full object-cover" />
          <div className="p-6">
            <span className="text-xs font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">{course.category}</span>
            <h3 className="text-lg font-bold mt-3 mb-2">{course.title}</h3>
            <p className="text-sm text-gray-600">{course.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Footer = ({ setPage }) => (
  <footer className="bg-gray-900 text-white py-12 mt-auto">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <span className="text-2xl font-bold mb-4 block">Empow<span className="text-teal-400">Her</span></span>
      <p className="text-gray-400">Bridging the gender gap in tech.</p>
      <div className="mt-8 text-sm text-gray-600">© 2025 EmpowHer Hackathon Project</div>
    </div>
  </footer>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- AUTH & DATA FETCHING ---
  useEffect(() => {
    const init = async () => {
      // 1. Sign in anonymously so we have permission to read/write
      await signInAnonymously(auth);
      
      // 2. Listen to the 'jobs' collection in real-time
      const q = query(collection(db, "jobs"), orderBy("createdAt", "desc"));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const jobList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setJobs(jobList);
        setLoading(false);
      });
      return unsubscribe;
    };
    init();
  }, []);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home setPage={setCurrentPage} />;
      case 'employer': return <EmployerPage setPage={setCurrentPage} />;
      case 'jobs': return <JobSeekerPage jobs={jobs} loading={loading} />;
      case 'courses': return <CoursesPage />;
      default: return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 flex flex-col">
      <Navbar setPage={setCurrentPage} currentPage={currentPage} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer setPage={setCurrentPage} />
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
}