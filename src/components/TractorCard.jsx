import { useState } from "react";
import { FaTimes } from "react-icons/fa";

const TractorCard = ({ tractor }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFlip = () => {
    setIsFlipped(true);
    setIsExpanded(true);
    document.body.style.overflow = "hidden";
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsFlipped(false);
    setIsExpanded(false);
    document.body.style.overflow = "unset";
  };

  return (
    <>
      {/* Háttér overlay ha ki van nagyítva */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 z-40 transition-opacity duration-300"
          onClick={handleClose}
        />
      )}

      {/* WRAPPER - Ez marad a grid-ben és megtartja a helyet */}
      <div className="relative" style={{ minHeight: isExpanded ? "550px" : "auto" }}>
        {/* Kártya */}
        <div
          className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 ${
            isExpanded
              ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-11/12 max-w-2xl"
              : "relative"
          }`}
        >
          <div
            className={`relative transition-transform duration-700 transform-style-3d ${
              isFlipped ? "rotate-y-180" : ""
            }`}
            style={{ transformStyle: "preserve-3d", minHeight: "550px" }}
          >
            {/* ELŐLAP */}
            <div
              className="absolute w-full h-full backface-hidden bg-white rounded-xl"
              style={{ backfaceVisibility: "hidden" }}
            >
              {/* Kép */}
              <div className="h-56 overflow-hidden">
                <img
                  src={tractor.image}
                  alt={tractor.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Tartalom */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {tractor.name}
                </h3>

                {/* Adatok */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Évjárat:</span>
                    <span className="font-semibold text-gray-800">
                      {tractor.year}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Teljesítmény:</span>
                    <span className="font-semibold text-gray-800">
                      {tractor.power} LE
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Üzemóra:</span>
                    <span className="font-semibold text-gray-800">
                      {tractor.hours} óra
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-200">
                    <span className="text-gray-600 font-medium">Ár:</span>
                    <span className="font-bold text-primary-600 text-xl">
                      {tractor.price.toLocaleString("hu-HU")} Ft
                    </span>
                  </div>
                </div>

                {/* Gomb */}
                <button
                  onClick={handleFlip}
                  className="w-full max-w-xs mx-auto block bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  További Információk
                </button>
              </div>
            </div>

            {/* HÁTLAP */}
            <div
              className="absolute w-full h-full backface-hidden bg-white rounded-xl"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              {/* Bezárás gomb */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors z-10 shadow-lg"
                aria-label="Bezárás"
              >
                <FaTimes size={20} />
              </button>

              {/* Tartalom wrapper */}
              <div className="h-full flex flex-col p-6">
                {/* Görgethetö tartalom */}
                <div className="flex-grow overflow-y-auto pr-2">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {tractor.name}
                  </h3>

                  <div className="prose prose-sm max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-6">
                      {tractor.description}
                    </p>

                    {/* További részletek */}
                    {tractor.features && tractor.features.length > 0 && (
                      <div>
                        <h4 className="font-bold text-lg mb-3 text-gray-800">
                          Felszereltség:
                        </h4>
                        <ul className="list-disc list-inside space-y-2">
                          {tractor.features.map((feature, index) => (
                            <li key={index} className="text-gray-700">
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Vissza gomb - ALULRA RÖGZÍTVE */}
                <div className="pt-4 border-t border-gray-200 mt-4">
                  <button
                    onClick={handleClose}
                    className="w-full max-w-xs mx-auto block bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Vissza
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TractorCard;
