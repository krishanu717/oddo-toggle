"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Caveat } from "next/font/google";
import Image from "next/image";

const caveat = Caveat({ subsets: ["latin"], weight: ["700"] });

// DATA: Mapped exactly to the "Target" screenshot visual flow
const apps = [
  // --- ROW 1 ---
  { name: "Accounting", icon: "/icons/icon1.svg", competitor: "Quickbooks", pos: "tl" },
  { name: "Knowledge", icon: "/icons/icon2.svg", competitor: "Notion", pos: "tl" },
  { name: "Sign", icon: "/icons/icon3.svg", competitor: "DocuSign", pos: "t" },
  { name: "CRM", icon: "/icons/icon4.svg", competitor: "Salesforce", pos: "tr" },
  { name: "Studio", icon: "/icons/icon5.svg", competitor: "Power Apps", pos: "tr" },
  { name: "Subscriptions", icon: "/icons/icon6.svg", competitor: "Chargebee", pos: "tr" },
  
  // --- ROW 2 ---
  { name: "Rental", icon: "/icons/icon7.svg", competitor: "", pos: "none" },
  { name: "Point of Sale", icon: "/icons/icon8.svg", competitor: "Lightspeed", pos: "tl" },
  { name: "Discuss", icon: "/icons/icon9.svg", competitor: "Slack", pos: "tr" },
  { name: "Documents", icon: "/icons/icon10.svg", competitor: "Box", pos: "tr" },
  { name: "Project", icon: "/icons/icon11.svg", competitor: "Asana", pos: "bl" },
  { name: "Timesheets", icon: "/icons/icon12.svg", competitor: "Harvest", pos: "r" },

  // --- ROW 3 ---
  { name: "Field Service", icon: "/icons/icon13.svg", competitor: "Service cloud", pos: "l" },
  { name: "Planning", icon: "/icons/icon14.svg", competitor: "Monday.com", pos: "tl" }, 
  { name: "Helpdesk", icon: "/icons/icon15.svg", competitor: "Zendesk", pos: "bl" },
  { name: "Website", icon: "/icons/icon16.svg", competitor: "shopify", pos: "bl" }, 
  { name: "Social Marketing", icon: "/icons/icon17.svg", competitor: "Hootsuite", pos: "br" },
  { name: "Email Marketing", icon: "/icons/icon18.svg", competitor: "Hubspot", pos: "r" },

  // --- ROW 4 (SAP GROUP) ---
  // These 4 are grouped by the curly brace, so 'competitor' is empty to hide individual arrows
  { name: "Purchase", icon: "/icons/icon19.svg", competitor: "", pos: "none" }, 
  { name: "Inventory", icon: "/icons/icon20.svg", competitor: "", pos: "none" }, 
  { name: "Manufacturing", icon: "/icons/icon21.svg", competitor: "", pos: "none" },
  { name: "Sales", icon: "/icons/icon22.svg", competitor: "", pos: "none" },
  
  // --- ROW 4 (REMAINING) ---
  { name: "HR", icon: "/icons/icon23.svg", competitor: "BambooHR", pos: "br" },
  { name: "Dashboard", icon: "/icons/icon24.svg", competitor: "Tableau", pos: "br" },
];

const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 50" className={`w-14 h-10 text-[#5D4037] ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M10,40 Q50,5 90,30" />
    <path d="M84,24 L90,30 L82,36" />
  </svg>
);

const SapBrace = () => (
    <svg viewBox="0 0 400 60" className="w-full h-full text-[#5D4037]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M10,10 C10,35 40,40 180,40 C190,40 195,55 200,55 C205,55 210,40 220,40 C360,40 390,35 390,10" />
    </svg>
);

function getPositionStyles(pos: string) {
    switch (pos) {
      case "tl": return "-top-16 -left-12";    
      case "t":  return "-top-20 inset-x-0 mx-auto"; 
      case "tr": return "-top-16 -right-12";   
      case "l":  return "top-0 -left-28";      
      case "r":  return "top-0 -right-28";     
      case "bl": return "-bottom-16 -left-12"; 
      case "b":  return "-bottom-20 inset-x-0 mx-auto";
      case "br": return "-bottom-16 -right-16"; 
      default: return "hidden"; 
    }
}
  
function getArrowRotation(pos: string) {
    switch (pos) {
      case "tl": return "rotate-[20deg] scale-x-[-1] translate-x-2"; 
      case "t":  return "rotate-90 translate-y-2";
      case "tr": return "rotate-[-20deg] translate-x-[-5px]"; 
      case "l":  return "rotate-[-10deg] scale-y-[-1]";
      case "r":  return "rotate-[10deg] scale-x-[-1] scale-y-[-1]";
      case "bl": return "rotate-[-45deg] scale-x-[-1] scale-y-[-1]";
      case "b":  return "rotate-[-90deg] translate-y-[-5px]";
      case "br": return "rotate-[45deg] scale-y-[-1]";
      default: return "";
    }
}

export default function OdooComparison() {
  // Swapped Logic:
  // false (Left) = Clean View
  // true (Right) = Chaos View
  const [isWithOdoo, setIsWithOdoo] = useState(false);

  return (
    <div className={`min-h-screen bg-gray-50 pb-20 flex flex-col items-center ${caveat.className} overflow-x-hidden`}>
      
      {/* GRID CONTAINER */}
      <div className="relative mt-24 max-w-7xl mx-auto px-10">
        
        {/* THE GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-12 gap-y-24">
          {apps.map((app, index) => (
            <div key={index} className="relative flex flex-col items-center group z-10">
              
              {/* ICON IMAGE */}
              <div className="w-20 h-20 bg-white rounded-xl shadow-sm flex items-center justify-center mb-3 border border-gray-100 relative overflow-hidden p-3 transition-transform duration-300">
                <Image 
                  src={app.icon} 
                  alt={app.name} 
                  width={64} 
                  height={64} 
                  className="object-contain" 
                />
              </div>
              
              <span className="text-gray-600 font-sans font-medium text-sm text-center z-30 relative bg-gray-50/80 px-1 rounded">
                {app.name}
              </span>

              {/* ANNOTATIONS (Visible when Toggle is ON/Right/Purple) */}
              <AnimatePresence>
                {isWithOdoo && app.competitor && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 5 }}
                    transition={{ duration: 0.4, delay: index * 0.02 }}
                    className={`absolute w-40 flex flex-col items-center pointer-events-none z-20 ${getPositionStyles(app.pos)}`}
                  >
                    <span className="text-3xl text-[#5D4037] font-bold -rotate-2 mb-0 leading-none pb-1">
                      {app.competitor}
                    </span>
                    <Arrow className={`${getArrowRotation(app.pos)}`} />
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>

        {/* --- SAP GROUP BRACE (Bottom Left Overlay) --- */}
        {/* Visible when Toggle is ON/Right/Purple */}
        <AnimatePresence>
            {isWithOdoo && (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    // w-[66%] spans roughly 4 columns in a 6-col grid (4/6 = 66.6%)
                    className="absolute -bottom-16 left-0 w-[66%] hidden lg:flex flex-col items-center pointer-events-none z-20"
                >
                    <div className="w-full h-16">
                        <SapBrace />
                    </div>
                    <span className="text-4xl text-[#5D4037] font-bold mt-1">
                        SAP
                    </span>
                </motion.div>
            )}
        </AnimatePresence>

      </div>

      {/* FOOTER TOGGLE */}
      <div className="mt-24 mb-12 bg-white px-8 py-4 rounded-full shadow-xl flex items-center gap-4 border border-gray-200 z-30 relative font-sans">
        <span className={`text-xl transition-colors ${!isWithOdoo ? "text-purple-700 font-bold" : "text-gray-400 font-bold"}`}>
          Imagine with Odoo
        </span>
        
        <button
          onClick={() => setIsWithOdoo(!isWithOdoo)}
          className={`w-16 h-9 rounded-full p-1 transition-colors duration-500 flex items-center cursor-pointer ${
            isWithOdoo ? "bg-purple-600" : "bg-gray-300"
          }`}
        >
          <motion.div
            layout
            className="w-7 h-7 bg-white rounded-full shadow-sm"
            transition={{ type: "spring", stiffness: 600, damping: 35 }}
            style={{ 
                marginLeft: isWithOdoo ? "auto" : "0", 
                marginRight: isWithOdoo ? "0" : "auto" 
            }}
          />
        </button>

        <span className={`text-xl transition-colors ${isWithOdoo ? "text-purple-700 font-bold" : "text-gray-400 font-bold"}`}>
          Imagine without Odoo
        </span>
      </div>

      {/* TEXT BLOCK (Visible when Toggle is OFF/Left/Grey) */}
      <AnimatePresence>
        {!isWithOdoo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center max-w-3xl mx-auto px-6 font-sans z-10"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Imagine a vast collection of business apps at your disposal.
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
              Got something to improve? There is an app for that.
              <br className="hidden md:inline" /> No complexity, no cost, just a one-click install.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Each app simplifies a process and empowers more people.
              <br className="hidden md:inline" /> Imagine the impact when everyone gets the right tool for the job, with perfect integration.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}