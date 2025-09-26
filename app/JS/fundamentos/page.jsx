"use client";
import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cards from "./cards"

const Page = () => {
  const [search, setSearch] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);

  

  const filteredCards = cards.filter((card) =>
    card.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen w-full text-white bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Barra superior */}
      <motion.div
        id="busqueda"
        className="flex h-[12vh] w-full items-center justify-between px-6"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link href={"/JS"}>
            <div className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-xl shadow-md cursor-pointer">
              ← Volver Atrás
            </div>
          </Link>
        </motion.div>

        <motion.input
          type="text"
          placeholder="Buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[40%] p-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-gray-500 focus:ring-2 focus:ring-gray-400 outline-none text-white shadow-md"
          whileFocus={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Cards */}
      <motion.div
        id="cards"
        className="flex justify-center flex-wrap gap-8 p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence>
          {filteredCards.map((card) => (
            <motion.div
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="flex flex-col h-[150px] w-[220px] bg-white/10 backdrop-blur-md rounded-2xl justify-center items-center cursor-pointer shadow-lg border border-gray-700"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 20 }}
              transition={{ duration: 0.25 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <p className="text-xl font-semibold">{card.name}</p>
              <div className=" flex justify-center items-center text-center text-sm text-gray-300 m-2">{card.description}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedCard(null)}
          >
            <motion.div
              className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 rounded-2xl max-w-3xl w-[90%] shadow-2xl border border-gray-700 relative"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-100 border-b border-gray-700 pb-2">
                {selectedCard.name}
              </h2>

              {selectedCard.description && (
                <p className="mb-3 text-gray-300">{selectedCard.description}</p>
              )}

              {selectedCard.code && (
                <motion.pre
                  className="bg-black/70 text-green-400 p-4 rounded-xl overflow-x-auto mb-6 border border-gray-700 shadow-inner"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <code>{selectedCard.code.content}</code>
                </motion.pre>
              )}

              {selectedCard.usageDescription && (
                <p className="mb-3 text-gray-300">{selectedCard.usageDescription}</p>
              )}
              {selectedCard.usageCode && (
                <motion.pre
                  className="bg-black/70 text-blue-400 p-4 rounded-xl overflow-x-auto border border-gray-700 shadow-inner"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <code>{selectedCard.usageCode.content}</code>
                </motion.pre>
              )}

              <motion.button
                onClick={() => setSelectedCard(null)}
                className="mt-8 px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
              >
                Cerrar
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
