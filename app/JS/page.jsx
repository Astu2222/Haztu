"use client";
import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { id: 1, name: "Fundamentos JS", href: "/JS/fundamentos" },
  { id: 2, name: "Imports", href: "/JS/imports" },
  { id: 3, name: "Librerias", href: "/JS/Libraries" },
];

const Page = () => {
  const [selectedSection, setSelectedSection] = useState(null);

  return (
    <div className="flex flex-col min-h-screen w-full text-white bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Barra superior */}
      <motion.div
        className="flex h-[12vh] w-full items-center justify-between px-6"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link href={"/"}>
            <div className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-xl shadow-md cursor-pointer">
              ← Volver Atrás
            </div>
          </Link>
        </motion.div>
      </motion.div>

      {/* Secciones */}
      <motion.div
        className="flex justify-center flex-wrap gap-8 p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence>
          {sections.map((section) => (
            <motion.div
              key={section.id}
              onClick={() => setSelectedSection(section)}
              className="flex flex-col h-[150px] w-[220px] bg-white/10 backdrop-blur-md rounded-2xl justify-center items-center cursor-pointer shadow-lg border border-gray-700"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 20 }}
              transition={{ duration: 0.25 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="text-xl font-semibold">{section.name}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal para confirmar navegación */}
      <AnimatePresence>
        {selectedSection && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedSection(null)}
          >
            <motion.div
              className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 rounded-2xl max-w-md w-[90%] shadow-2xl border border-gray-700 relative"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-100 border-b border-gray-700 pb-2">
                {selectedSection.name}
              </h2>

              <p className="mb-6 text-gray-300 text-center">
                Vas a ir a la página: <span className="text-blue-400">{selectedSection.href}</span>
              </p>

              <div className="flex justify-center gap-4">
                <Link href={selectedSection.href}>
                  <motion.button
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-800 text-white rounded-xl shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Ir
                  </motion.button>
                </Link>

                <motion.button
                  onClick={() => setSelectedSection(null)}
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                >
                  Cancelar
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
