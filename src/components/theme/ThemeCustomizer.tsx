"use client";

import React, { useState, useEffect } from "react";
import { useTheme as useNextTheme } from "next-themes";
import { useThemeCustomizer, fontOptions } from "@/components/theme/ThemeProvider";
import { 
  Settings, 
  Sun, 
  Moon, 
  Monitor, 
  Palette, 
  Type, 
  Check, 
  RotateCcw,
  ChevronRight
} from "lucide-react";
import NavigationDrawer from "../ui/navigationDrawer";

const ThemeCustomizer: React.FC = () => {
  const { theme, setTheme } = useNextTheme();
  const { 
    primaryColor, 
    setPrimaryColor, 
    fontFamily, 
    setFontFamily, 
    isCustomizerOpen, 
    toggleCustomizer 
  } = useThemeCustomizer();
  
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("theme");
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  useEffect(() => setMounted(true), []);

  const colorOptions = [
    { name: "brand", label: "Brand Blue", color: "#465fff", gradient: "from-blue-500 to-indigo-600" },
    { name: "blue", label: "Sky Blue", color: "#0ba5ec", gradient: "from-sky-400 to-blue-600" },
    { name: "yellow", label: "Yellow", color: "#facc15", gradient: "from-amber-500 to-yellow-500" },
    { name: "magenta", label: "Magenta", color: "#d946ef", gradient: "from-fuchsia-500 to-pink-600" },
    { name: "purple", label: "Purple", color: "#7a5af8", gradient: "from-purple-500 to-violet-600" },
    { name: "pink", label: "Pink", color: "#ec4899", gradient: "from-pink-500 to-rose-500" },
    { name: "green", label: "Green", color: "#12b76a", gradient: "from-emerald-500 to-green-600" },
    { name: "orange", label: "Orange", color: "#fb6514", gradient: "from-orange-500 to-red-500" },
    { name: "red", label: "Red", color: "#f04438", gradient: "from-red-500 to-pink-500" },
  ];

  const themeOptions = [
    { key: "light", label: "Light", icon: Sun, description: "Clean and bright interface" },
    { key: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
    { key: "system", label: "System", icon: Monitor, description: "Follows system preference" },
  ];

  const fontOptionsList = Object.entries(fontOptions).map(([key, value]) => ({
    key,
    name: value.name,
    preview: "Aa",
    description: key === 'libre-baskerville' ? 'Traditional and elegant serif' : key === 'jetbrains-mono' ? 'Fixed-width coding font' : key === 'system' ? 'System default font' : 'Modern and clean sans-serif'
  }));

  const sections = [
    { id: "theme", label: "Appearance", icon: Sun },
    { id: "colors", label: "Colors", icon: Palette },
    { id: "typography", label: "Typography", icon: Type },
  ];

  const resetToDefaults = () => {
    setTheme("system");
    setPrimaryColor("brand" as any);
    setFontFamily("outfit" as any);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100000]">
        <button
          onClick={toggleCustomizer}
          className="group relative bg-primary hover:shadow-2xl rounded-l-lg p-4 transition-all duration-700 hover:scale-105 hover:pr-6"
          aria-label="Open theme customizer"
        >
          <Settings className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90" />
          <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <div className="card px-3 py-2 text-xs whitespace-nowrap">
              Customize Theme
              <div className="absolute left-full top-1/2 -translate-y-1/2 border-l-4 border-l-gray-900 dark:border-l-white border-y-4 border-y-transparent"></div>
            </div>
          </div>
        </button>
      </div>

      <NavigationDrawer
        isOpen={isCustomizerOpen}
        onClose={toggleCustomizer}
        location="right"
        title="Theme Studio"
        headerContent={
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-xl shadow-lg">
              <Palette className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Theme Studio</h3>
              <p className="text-sm">Customize your experience</p>
            </div>
          </div>
        }
        width="24rem"
      >
        {/* Navigation Tabs */}
        <div className="flex my-4">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex-1 rounded-xl flex items-center justify-center gap-2 py-4 px-2 text-sm font-medium transition-all duration-200 ${
                  activeSection === section.id
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "hover:bg-primary/5 hover:text-accent-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{section.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div
          className="flex-1 overflow-y-auto p-6 space-y-8 max-h-[calc(100vh-4.5rem)]"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {/* Theme Mode Section */}
          {activeSection === "theme" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Sun className="h-5 w-5" />
                  Appearance Mode
                </h4>
                <div className="space-y-3">
                  {themeOptions.map((option) => {
                    const Icon = option.icon;
                    const isActive = theme === option.key;
                    return (
                      <button
                        key={option.key}
                        onClick={() => setTheme(option.key)}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer duration-100 group ${
                          isActive
                            ? "border-border"
                            : "border-border hover:border-border hover:bg-primary/10"
                        }`}
                      >
                        <div
                          className={`p-3 rounded-xl transition-colors duration-200 ${
                            isActive
                              ? "bg-primary"
                              : "bg-primary/20 group-hover:bg-primary/20"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className={`font-medium ${isActive ? "text-primary" : ""}`}>
                            {option.label}
                          </div>
                          <div className="text-xs">{option.description}</div>
                        </div>
                        {isActive && (
                          <div className="p-1 bg-primary rounded-full">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Colors Section */}
          {activeSection === "colors" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Primary Color
                </h4>
                <div className="grid grid-cols-1 gap-3 overflow-y-auto max-h-96">
                  {colorOptions.map((option) => {
                    const isActive = primaryColor === option.name;
                    return (
                      <button
                        key={option.name}
                        onClick={() => setPrimaryColor(option.name as any)}
                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 group ${
                          isActive
                            ? "border-border bg-primary/30 scale-[1.02]"
                            : "border-gray-200 dark:border-border hover:bg-primary/10"
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${option.gradient} flex items-center justify-center`}
                        >
                          {isActive && <Check className="h-5 w-5 text-white" />}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm">{option.color}</div>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 text-primary transition-transform duration-200 ${
                            isActive ? "rotate-90" : "group-hover:translate-x-1"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Typography Section */}
          {activeSection === "typography" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Type className="h-5 w-5" />
                  Font Family
                </h4>
                <div className="space-y-3">
                  {fontOptionsList.map((font) => {
                    const isActive = fontFamily === font.key;
                    return (
                      <button
                        key={font.key}
                        onClick={() => setFontFamily(font.key as any)}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 group ${
                          isActive
                            ? "border-border bg-primary"
                            : "border-border hover:border-border hover:bg-primary/10"
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold transition-colors duration-200 ${
                            isActive ? "bg-background" : "bg-primary/20 group-hover:bg-primary/20"
                          }`}
                          style={{ fontFamily: fontOptions[font.key as keyof typeof fontOptions].family }}
                        >
                          {font.preview}
                        </div>
                        <div className="flex-1 text-left">
                          <div className={`font-medium ${isActive ? "text-background" : ""}`}>{font.name}</div>
                          <div className={isActive ? "text-xs text-nowrap text-background" : "text-xs text-nowrap"}>
                            {font.description}
                          </div>
                        </div>
                        {isActive && (
                          <div className="p-1 bg-background rounded-full">
                            <Check className="h-3 w-3 text-primary" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border rounded-2xl bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex gap-3">
            <button
              onClick={resetToDefaults}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-primary/10 hover:bg-primary/20 cursor-pointer rounded-xl font-medium transition-colors duration-100"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </NavigationDrawer>
    </>
  );
};

export default ThemeCustomizer;