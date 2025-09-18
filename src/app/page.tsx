"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { error } from "console";

interface IInterpretation{
  $id: string;
  term: string;
  interpretation: string;
}

export default function Home() {
  const [editing, setEditing] = useState<string | null>(null);
  const [interpretation, setInterpretation] = useState<IInterpretation []>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  const handleDelete = async (id:string) => {
    try {
      await fetch('/api/interpretations/${id}', {method: "DELETE"});
      setInterpretation((prevInterpretation) => (
        prevInterpretation?.filter((i) => i.$id !== id)
      ));
    } catch(error){
      setError("Failed to delete interpretation");
    }
  };


  useEffect (() => {
    const fetchInterpretation = async () => {
      setIsLoading(true);
      try {
        const response = await fetch("/api/interpretations");
        if (!response.ok) {
          throw new Error("Failed to fetch interpretation");
        }
        const data = await response.json();
        setInterpretation(data);

      } catch (error) {
        console.log("Error: ", error);
        setError("Failed to load interpretations. Please Reload the page")
      } finally {
        setIsLoading(false);
      }
    };

    fetchInterpretation();
  }, []);

  return (
    <section className="px-25 py-10">
      {error && <p className="py-4 text-red-500">{error}</p>}
      {isLoading ? (<p>Loading...</p>) : (
        <div>
          {
            interpretation?.map(interpretation => (
              <div className="py-4">
                <div key={interpretation.$id} className="bg-gray-200 rounded-md py-4 px-4">
                  {/* Titulo */}
                  <div>
                    <h1 className="text-2xl font-bold text-black">{interpretation.term}</h1>
                  </div>

                  {/* Descrição */}
                  <div className="py-4">
                    <h2>{interpretation.interpretation}</h2>
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditing(interpretation.$id)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow transition">
                      Editar
                    </button>

                    <button onClick={() => handleDelete(interpretation.$id)}   className="bg-red-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow transition">
                      Excluir
                    </button>
                  </div>

                  {/*Section edit interpretation*/}
                  {editing === interpretation.$id && (
                    <div className="mt-6 p-4 bg-white border rounded-lg shadow-lg">
                      <h2 className="text-xl font-semibold mb-2 text-black">
                        Editando conteúdo
                      </h2>
                      <input
                        type="text"
                        placeholder="Novo título"
                        className="w-full border px-3 py-2 rounded-md mb-3"
                      />
                      <textarea
                        placeholder="Nova descrição"
                        className="w-full border px-3 py-2 rounded-md mb-3"
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditing(null)}
                          className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md"
                        >
                          Cancelar
                        </button>
                        <button 
                          onClick={() => setEditing(null)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
                        >
                          Salvar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          }
        </div>
      )}
    </section>
  );
}
