import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Code, Bot, Zap, Cloud, BarChart3, Lock, MessageSquare } from 'lucide-react';
import React from 'react';

// ------------------------------------
// 1. Tool Data Structure
// ------------------------------------

// Define the categories and their corresponding tools
const toolCategories = [
  {
    category: "Functional & Automation Testing 🤖",
    description: "Tools for automating user flows and verifying application behavior.",
    icon: Bot,
    tools: [
      { name: "Selenium", usage: "Browser automation for web applications." },
      { name: "Cypress", usage: "Fast, easy, and reliable testing for anything that runs in a browser." },
      { name: "Playwright", usage: "Reliable end-to-end testing for modern web apps." },
      { name: "Appium", usage: "Cross-platform mobile (iOS/Android) automation." },
    ],
  },
  {
    category: "API & Performance Testing ⚡",
    description: "Tools for load generation, stress testing, and backend service validation.",
    icon: Zap,
    tools: [
      { name: "Postman", usage: "API development, testing, and documentation." },
      { name: "JMeter", usage: "Load and performance testing for various protocols." },
      { name: "Gatling", usage: "High-performance, code-based load testing." },
      { name: "SoapUI", usage: "Testing of SOAP and REST APIs and web services." },
    ],
  },
  {
    category: "Test Management & Reporting 📊",
    description: "Platforms for planning tests, tracking execution, and managing defects.",
    icon: BarChart3,
    tools: [
      { name: "Jira/Confluence", usage: "Issue tracking and centralized documentation." },
      { name: "TestRail", usage: "Web-based test case management." },
      { name: "Azure DevOps", usage: "Integrated solution for planning, development, and testing." },
      { name: "Xray (Jira Add-on)", usage: "Test management directly integrated with Jira." },
    ],
  },
  {
    category: "Security Testing & Scanning 🔒",
    description: "Tools to identify vulnerabilities and potential security risks.",
    icon: Lock,
    tools: [
      { name: "OWASP ZAP", usage: "Finding vulnerabilities in web applications." },
      { name: "Burp Suite", usage: "Leading tool for performing web application security testing." },
      { name: "Sonarqube", usage: "Continuous inspection of code quality and security." },
    ],
  },
];

// ------------------------------------
// 2. Tool Card Component
// ------------------------------------

interface ToolCardProps {
  name: string;
  usage: string;
}

const ToolCard: React.FC<ToolCardProps> = ({ name, usage }) => (
  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 transition-transform hover:shadow-md hover:scale-[1.02]">
    <h4 className="text-md font-semibold text-gray-900 dark:text-white flex items-center">
      <Code className="w-4 h-4 mr-2 text-primary" />
      {name}
    </h4>
    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{usage}</p>
  </div>
);



export default function Tools() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col w-full max-w-8xl">
            <Header />
            <main className="flex-1 px-4 md:px-10 py-8">
              <div className="@container">
                
                {/* Hero Header */}
                <div className="text-center py-8 border-b border-gray-200 dark:border-gray-700 mb-10">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-3">
                    Essential QA Tools
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 max-w-4xl mx-auto">
                    A curated collection of the best tools used across different phases of software testing—from automated execution to management and reporting.
                  </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 gap-12">
                  {toolCategories.map((categoryData) => (
                    <section key={categoryData.category} className="pb-8">
                      <div className="flex items-center mb-6">
                        <categoryData.icon className="w-8 h-8 mr-3 text-primary" />
                        <div>
                          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            {categoryData.category}
                          </h2>
                          <p className="text-md text-gray-500 dark:text-gray-400">
                            {categoryData.description}
                          </p>
                        </div>
                      </div>

                      {/* Tools List Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {categoryData.tools.map((tool) => (
                          <ToolCard 
                            key={tool.name} 
                            name={tool.name} 
                            usage={tool.usage} 
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
                
                {/* Call to Action or Note */}
                <div className="mt-12 p-6 bg-yellow-100 dark:bg-yellow-900/40 border-l-4 border-yellow-500 rounded-lg flex items-start">
                    <MessageSquare className="w-6 h-6 mr-3 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-800 dark:text-gray-300">
                        **Tip:** The best tool for any QA project depends on the **technology stack** and **testing strategy**. Hybrid tools combining automation and AI are becoming increasingly popular.
                    </p>
                </div>

              </div>
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}