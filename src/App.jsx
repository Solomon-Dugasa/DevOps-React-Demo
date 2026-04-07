import React, { useState } from 'react';

function App() {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployCount, setDeployCount] = useState(0);

  const handleDeploy = () => {
    if (isDeploying) return;
    setIsDeploying(true);
    // Simulate a deployment process taking 1.5 seconds
    setTimeout(() => {
      setIsDeploying(false);
      setDeployCount(prev => prev + 1);
    }, 1500);
  };

  const features = [
    {
      title: "Automation",
      icon: (
        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      ),
      description: "Automate builds, testing, and deployments safely so you can focus on writing great code instead of doing manual configurations."
    },
    {
      title: "Continuous Integration",
      icon: (
        <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
      ),
      description: "Every code push is automatically built and tested, ensuring that errors are caught early and code coverage stays high."
    },
    {
      title: "Continuous Deployment",
      icon: (
        <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      ),
      description: "Merge approved changes and automatically deploy to staging or production, enabling rapid iterative feedback."
    }
  ];

  const steps = [
    { name: "Code", desc: "Commit to Source" },
    { name: "Build", desc: "Install & Compile" },
    { name: "Test", desc: "Run Test Suite" },
    { name: "Deploy", desc: "Push to Live" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans tracking-wide text-slate-800 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Navigation Layer */}
      <nav className="w-full bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50 transition-all">
        <div className="font-bold text-2xl text-indigo-700 flex items-center gap-2 tracking-tight">
          <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          DevOpsDemo@
        </div>
        <div className="space-x-6 text-sm font-semibold text-slate-600 hidden md:block">
          <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
         <a href="#features" className="hover:text-indigo-600 transition-colors">Produt</a>

          <a href="#pipeline" className="hover:text-indigo-600 transition-colors">Pipeline</a>
          <button className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors ml-2">
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative w-full flex-grow flex flex-col justify-center items-center py-24 overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-blue-400/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute top-32 -right-32 w-[300px] h-[300px] bg-purple-400/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-100 shadow-sm text-indigo-700 text-sm font-semibold mb-8 hover:shadow-md transition-shadow cursor-default">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Pipeline Status: All Systems Operational
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-900 leading-tight">
            Master the Art of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 animate-gradient-x">
              Automated Delivery
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
            Explore a live demonstration of modern CI/CD. See firsthand how automation transforms manual deployments into a seamless, reliable pipeline from code to production.
          </p>
          
          <div className="flex flex-col items-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
              <button 
                onClick={handleDeploy}
                disabled={isDeploying}
                className={`w-full sm:w-auto text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-all transform focus:ring-2 focus:ring-indigo-300 focus:outline-none flex items-center justify-center gap-2 ${
                  isDeploying 
                    ? 'bg-indigo-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-lg shadow-indigo-200/50'
                }`}
              >
                {isDeploying ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Deploying...
                  </>
                ) : (
                  'Deploy Project Now'
                )}
              </button>
              <a href="#pipeline" className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold py-3 px-8 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:border-slate-300">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                See How It Works
              </a>
            </div>

            {/* Simulated Deployment Counter display */}
            {deployCount > 0 && (
              <div className="mt-8 text-sm font-medium text-emerald-700 bg-emerald-50 px-5 py-2.5 rounded-full border border-emerald-200 shadow-sm animate-pulse flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Successfully completed {deployCount} simulated {deployCount === 1 ? 'deployment' : 'deployments'} today!
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Pipeline Visualization */}
      <section id="pipeline" className="bg-slate-900 py-24 border-y border-slate-800 relative overflow-hidden">
        {/* Subtle grid pattern background for the dark section */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">The Modern CI/CD Workflow</h2>
            <p className="text-slate-400 mt-4 text-lg">From a single commit to a globally deployed application in under 3 minutes.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 md:gap-4">
            {steps.map((step, idx) => (
              <React.Fragment key={idx}>
                {/* Step Card */}
                <div className="flex-1 w-full bg-slate-800/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 text-center relative group hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-500 cursor-default shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                  <div className="w-14 h-14 mx-auto bg-slate-900 border border-slate-700 text-indigo-400 rounded-2xl flex items-center justify-center font-bold text-xl mb-6 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-500 transition-all duration-300 shadow-inner group-hover:scale-110">
                    {idx + 1}
                  </div>
                  <h4 className="font-bold text-xl mb-2 text-slate-100 group-hover:text-white transition-colors">{step.name}</h4>
                  <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{step.desc}</p>
                </div>
                
                {/* Arrow connector */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:flex text-slate-600 items-center justify-center group-hover:text-indigo-400 transition-colors">
                    <svg className="w-8 h-8 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </div>
                )}
                {/* Mobile Arrow Connector */}
                {idx < steps.length - 1 && (
                  <div className="flex md:hidden text-slate-600 items-center justify-center py-2 group-hover:text-indigo-400 transition-colors">
                    <svg className="w-8 h-8 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 17l-4 4m0 0l-4-4m4 4V3"></path></svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24 bg-white relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Why Adopt DevOps?</h2>
          <p className="text-slate-500 mt-4 text-lg">The core pillars of a healthy software delivery lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-indigo-100/50 hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300 shadow-sm border border-indigo-100/50">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800 tracking-tight group-hover:text-indigo-900 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-center items-center gap-3 mb-6 opacity-80 hover:opacity-100 transition-opacity">
            <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
            <span className="font-extrabold text-white text-xl tracking-tight">DevOpsDemo</span>
          </div>
          <p className="text-sm font-medium mb-2">
            &copy; {new Date().getFullYear()} Modern DevOps Systems.
          </p>
          <p className="text-xs text-slate-600">
            Built with React, Vite & Tailwind CSS by GitHub Copilot.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
