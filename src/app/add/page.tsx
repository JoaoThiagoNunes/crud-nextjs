export default function Add(){
    return (
        <div className="mx-40 my-15 px-10 py-4 bg-white border rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-2 text-black">
              Novo elemento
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
              <button className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md">
                Cancelar
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md">
                Salvar
              </button>
            </div>
          </div>

    );
}